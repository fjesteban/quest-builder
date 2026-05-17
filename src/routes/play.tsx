import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { storyStore, useStory } from "@/lib/story-store";
import {
  ATTRIBUTES,
  STORAGE_KEY,
  type Attribute,
  type Enemy,
  type Item,
  type NodeData,
} from "@/lib/story-types";
import {
  STANCES,
  type Stance,
  followThrough,
  getTargetNodeId,
  rollD20,
} from "@/lib/story-runtime";
import { ArrowLeft, Heart, Swords, Dices } from "lucide-react";

export const Route = createFileRoute("/play")({
  head: () => ({ meta: [{ title: "Probar historia — Aventura D20" }] }),
  component: PlayPage,
});

interface PlayerState {
  hp: number;
  maxHp: number;
  attrs: Record<Attribute, number>;
  inventory: { itemId: string; quantity: number }[];
  knownPhrases: Set<string>;
}

interface CombatState {
  enemyId: string;
  enemyHp: number;
  round: number;
}

type Phase =
  | { kind: "idle" }
  | { kind: "node"; nodeId: string }
  | { kind: "combat"; nodeId: string; combat: CombatState }
  | { kind: "ended" };

function PlayPage() {
  const story = useStory();
  const [player, setPlayer] = useState<PlayerState | null>(null);
  const [phase, setPhase] = useState<Phase>({ kind: "idle" });
  const [log, setLog] = useState<string[]>([]);

  const itemsById = useMemo(
    () => new Map(story.items.map((i) => [i.id, i])),
    [story.items],
  );
  const enemiesById = useMemo(
    () => new Map(story.enemies.map((e) => [e.id, e])),
    [story.enemies],
  );

  useEffect(() => {
    storyStore.reload();
  }, []);

  useEffect(() => {
    const syncFromStorage = (e: StorageEvent) => {
      if (e.key === null || e.key === STORAGE_KEY) {
        storyStore.reload();
      }
    };
    window.addEventListener("storage", syncFromStorage);
    return () => window.removeEventListener("storage", syncFromStorage);
  }, []);

  function pushLog(line: string) {
    setLog((l) => [...l, line]);
  }

  function start() {
    const startId = story.meta.startNodeId;
    if (startId == null) return;
    const initial: PlayerState = {
      hp: story.meta.initialHp,
      maxHp: story.meta.initialHp,
      attrs: { ...story.meta.initialAttributes },
      inventory: story.meta.initialInventory.map((e) => ({ ...e })),
      knownPhrases: new Set(),
    };
    setPlayer(initial);
    setLog([`Empieza la aventura: ${story.meta.title}`]);
    goToNode(String(startId), initial);
  }

  function reset() {
    setPlayer(null);
    setPhase({ kind: "idle" });
    setLog([]);
  }

  function effectiveAttrs(p: PlayerState): Record<Attribute, number> {
    const out = { ...p.attrs };
    for (const inv of p.inventory) {
      const it = itemsById.get(inv.itemId);
      if (!it || it.consumable) continue;
      for (const [k, v] of Object.entries(it.modifiers)) {
        if (v) out[k as Attribute] = (out[k as Attribute] ?? 0) + v;
      }
    }
    return out;
  }

  function goToNode(nodeId: string, p: PlayerState) {
    const node = story.nodes[nodeId];
    if (!node) {
      pushLog("El camino se desvanece... (nodo no encontrado)");
      setPhase({ kind: "ended" });
      return;
    }
    // Auto-pasar nodos de evento
    if (node.kind === "event") {
      if (node.phrase.trim()) {
        const phrase = node.phrase.trim();
        if (!p.knownPhrases.has(phrase)) {
          const next = { ...p, knownPhrases: new Set([...p.knownPhrases, phrase]) };
          setPlayer(next);
          pushLog(`📜 Has aprendido: "${phrase}"`);
          const target = getTargetNodeId(story.drawflow, nodeId, 0);
          if (target) goToNode(target, next);
          else setPhase({ kind: "ended" });
          return;
        }
      }
      const target = getTargetNodeId(story.drawflow, nodeId, 0);
      if (target) goToNode(target, p);
      else setPhase({ kind: "ended" });
      return;
    }
    if (node.kind === "combat") {
      const enemy = node.enemyId ? enemiesById.get(node.enemyId) : null;
      if (!enemy) {
        pushLog("Combate sin enemigo definido, se omite.");
        const next = getTargetNodeId(story.drawflow, nodeId, 0);
        if (next) goToNode(next, p);
        else setPhase({ kind: "ended" });
        return;
      }
      pushLog(`⚔️ ${node.title}: aparece ${enemy.name} (HP ${enemy.hp})`);
      setPhase({
        kind: "combat",
        nodeId,
        combat: { enemyId: enemy.id, enemyHp: enemy.hp, round: 1 },
      });
      return;
    }
    setPhase({ kind: "node", nodeId });
  }

  function choose(nodeId: string, outputIndex: number, label: string) {
    if (!player) return;
    pushLog(`→ ${label}`);
    const target = getTargetNodeId(story.drawflow, nodeId, outputIndex);
    if (!target) {
      pushLog("(esta salida no lleva a ningún sitio)");
      setPhase({ kind: "ended" });
      return;
    }
    goToNode(target, player);
  }

  function resolveSituationRoll(node: NodeData & { kind: "situation"; mode: "roll" }) {
    if (!player) return;
    const attrs = effectiveAttrs(player);
    const roll = rollD20();
    const total = roll + (attrs[node.attribute] ?? 0);
    const success = total >= node.dc;
    pushLog(
      `🎲 Tirada ${node.attribute}: d20(${roll}) + ${attrs[node.attribute]} = ${total} vs DC ${node.dc} → ${success ? "Éxito" : "Fallo"}`,
    );
    choose(
      phaseNodeId() ?? "",
      success ? 0 : 1,
      success ? "Éxito" : "Fallo",
    );
  }

  function phaseNodeId(): string | null {
    return phase.kind === "node" || phase.kind === "combat" ? phase.nodeId : null;
  }

  function combatRound(stance: Stance, action: "attack" | "flee") {
    if (phase.kind !== "combat" || !player) return;
    const enemy = enemiesById.get(phase.combat.enemyId);
    if (!enemy) return;
    const st = STANCES.find((s) => s.value === stance)!;
    const attrs = effectiveAttrs(player);

    if (action === "flee") {
      const roll = rollD20();
      const total = roll + attrs.agilidad;
      const ok = total >= enemy.fleeDC;
      pushLog(`🏃 Huida: d20(${roll}) + agi(${attrs.agilidad}) = ${total} vs DC ${enemy.fleeDC} → ${ok ? "Huyes" : "No escapas"}`);
      if (ok) {
        finishCombat(phase.nodeId, 2, "Huida");
        return;
      }
      // El enemigo ataca al fallar la huida
      enemyAttack(enemy, attrs, st, 0);
      return;
    }

    // Ataque del jugador
    const atkRoll = rollD20();
    const atkTotal = atkRoll + attrs.fuerza + st.atk;
    const dc = 10 + enemy.defense;
    const hit = atkTotal >= dc;
    pushLog(
      `🗡️ [${st.label}] Ataque: d20(${atkRoll}) + fue(${attrs.fuerza}) ${st.atk >= 0 ? "+" : ""}${st.atk} = ${atkTotal} vs ${dc} → ${hit ? `IMPACTO (${attrs.fuerza} daño)` : "FALLO"}`,
    );
    const newEnemyHp = hit ? phase.combat.enemyHp - Math.max(1, attrs.fuerza) : phase.combat.enemyHp;
    if (newEnemyHp <= 0) {
      pushLog(`💀 ${enemy.name} cae derrotado`);
      finishCombat(phase.nodeId, 0, "Victoria");
      return;
    }
    enemyAttack(enemy, attrs, st, newEnemyHp);
  }

  function enemyAttack(
    enemy: Enemy,
    attrs: Record<Attribute, number>,
    st: { atk: number; def: number; label: string },
    nextEnemyHp: number,
  ) {
    if (!player || phase.kind !== "combat") return;
    const roll = rollD20();
    const total = roll + enemy.strength;
    const dc = 10 + attrs.agilidad + st.def;
    const hit = total >= dc;
    pushLog(
      `👹 ${enemy.name} ataca: d20(${roll}) + ${enemy.strength} = ${total} vs def(${dc}) → ${hit ? `IMPACTO (${enemy.damage} daño)` : "FALLO"}`,
    );
    const newHp = hit ? player.hp - enemy.damage : player.hp;
    const nextPlayer = { ...player, hp: newHp };
    setPlayer(nextPlayer);
    if (newHp <= 0) {
      pushLog("☠️ Has caído en combate");
      finishCombat(phase.nodeId, 1, "Derrota");
      return;
    }
    if (nextEnemyHp !== phase.combat.enemyHp) {
      setPhase({
        ...phase,
        combat: { ...phase.combat, enemyHp: nextEnemyHp, round: phase.combat.round + 1 },
      });
    } else {
      setPhase({
        ...phase,
        combat: { ...phase.combat, round: phase.combat.round + 1 },
      });
    }
  }

  function finishCombat(nodeId: string, outputIndex: number, label: string) {
    if (!player) return;
    pushLog(`→ ${label}`);
    const target = getTargetNodeId(story.drawflow, nodeId, outputIndex);
    if (!target) {
      setPhase({ kind: "ended" });
      return;
    }
    goToNode(target, player);
  }

  function pickTreasure(node: NodeData & { kind: "treasure" }) {
    if (!player) return;
    const valid = node.pool.filter((p) => p.itemId);
    if (valid.length === 0) {
      pushLog("El cofre está vacío.");
    } else {
      const pick = valid[Math.floor(Math.random() * valid.length)];
      const it = itemsById.get(pick.itemId!);
      if (it) {
        const inv = [...player.inventory];
        const existing = inv.find((e) => e.itemId === it.id);
        if (existing) existing.quantity += pick.quantity;
        else inv.push({ itemId: it.id, quantity: pick.quantity });
        const nextHp = Math.min(player.maxHp, player.hp + (it.hpModifier || 0));
        const next = { ...player, inventory: inv, hp: nextHp };
        setPlayer(next);
        pushLog(`🎁 Encuentras: ${it.name} x${pick.quantity}`);
        const target = getTargetNodeId(story.drawflow, phase.kind === "node" ? phase.nodeId : "", 0);
        if (target) goToNode(target, next);
        else setPhase({ kind: "ended" });
        return;
      }
    }
    const target = getTargetNodeId(story.drawflow, phase.kind === "node" ? phase.nodeId : "", 0);
    if (target) goToNode(target, player);
    else setPhase({ kind: "ended" });
  }

  // Auto-trigger treasure
  useEffect(() => {
    if (phase.kind === "node" && player) {
      const node = story.nodes[phase.nodeId];
      if (node?.kind === "treasure") {
        // Pequeño delay para mostrar el texto
        const t = setTimeout(() => pickTreasure(node), 50);
        return () => clearTimeout(t);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase.kind === "node" ? phase.nodeId : null]);

  const currentNode: NodeData | null =
    phase.kind === "node" || phase.kind === "combat"
      ? story.nodes[phase.nodeId] ?? null
      : null;

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="flex items-center justify-between border-b bg-card px-4 py-2">
        <div className="flex items-center gap-2">
          <Button asChild size="sm" variant="ghost">
            <Link to="/admin">
              <ArrowLeft className="h-3 w-3" /> Volver al editor
            </Link>
          </Button>
          <h1 className="text-base font-semibold">Modo prueba · {story.meta.title}</h1>
        </div>
        <div className="flex gap-2">
          {phase.kind !== "idle" && (
            <Button size="sm" variant="outline" onClick={reset}>
              Reiniciar
            </Button>
          )}
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 gap-4 p-4 md:grid-cols-[1fr_22rem]">
        <main className="flex flex-col gap-4">
          {phase.kind === "idle" && (
            <Card className="p-6">
              <h2 className="text-xl font-semibold">Listo para jugar</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Vas a recorrer la historia como un jugador. Tu personaje empieza
                con {story.meta.initialHp} HP.
              </p>
              {story.meta.startNodeId == null ? (
                <p className="mt-4 text-sm text-destructive">
                  Define un nodo de inicio (★) en el editor antes de probar.
                </p>
              ) : (
                <Button className="mt-4" onClick={start}>
                  Empezar aventura
                </Button>
              )}
            </Card>
          )}

          {phase.kind === "ended" && (
            <Card className="p-6">
              <h2 className="text-xl font-semibold">Fin de la partida</h2>
              <Button className="mt-4" onClick={reset}>
                Volver al inicio
              </Button>
            </Card>
          )}

          {currentNode && player && (
            <Card className="flex flex-col gap-4 p-6">
              <div className="flex items-center gap-2">
                <Badge variant="secondary">
                  {currentNode.kind === "situation"
                    ? "Situación"
                    : currentNode.kind === "combat"
                      ? "Combate"
                      : currentNode.kind === "treasure"
                        ? "Tesoro"
                        : "Fin"}
                </Badge>
                <h2 className="text-xl font-semibold">{currentNode.title}</h2>
              </div>
              {currentNode.text && (
                <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground/90">
                  {currentNode.text}
                </p>
              )}

              {currentNode.kind === "situation" && currentNode.mode === "choices" && (
                <div className="flex flex-col gap-2">
                  {currentNode.options.map((opt, i) => {
                    const targetId = getTargetNodeId(story.drawflow, phase.kind === "node" ? phase.nodeId : "", i);
                    const targetNode = targetId ? story.nodes[targetId] : null;
                    const resolved = targetNode
                      ? followThrough(story.drawflow, story.nodes, targetId)
                      : null;
                    const resolvedNode = resolved ? story.nodes[resolved] : null;
                    const gate = (resolvedNode as { requiredEventPhrase?: string | null } | null)
                      ?.requiredEventPhrase;
                    const blocked = !!gate && !player.knownPhrases.has(gate);
                    return (
                      <Button
                        key={opt.id}
                        variant="outline"
                        className="justify-start"
                        disabled={blocked}
                        onClick={() => choose(phase.kind === "node" ? phase.nodeId : "", i, opt.label)}
                      >
                        {opt.label}
                        {blocked && (
                          <span className="ml-auto text-[10px] text-muted-foreground">
                            🔒 requiere evento
                          </span>
                        )}
                      </Button>
                    );
                  })}
                </div>
              )}

              {currentNode.kind === "situation" && currentNode.mode === "roll" && (
                <div className="flex flex-col gap-2">
                  <p className="text-sm text-muted-foreground">
                    Tirada de <b>{currentNode.attribute}</b> · DC {currentNode.dc}
                  </p>
                  <Button onClick={() => resolveSituationRoll(currentNode)}>
                    <Dices className="h-4 w-4" /> Tirar d20
                  </Button>
                </div>
              )}

              {currentNode.kind === "combat" && phase.kind === "combat" && (
                <CombatPanel
                  enemy={enemiesById.get(phase.combat.enemyId)!}
                  enemyHp={phase.combat.enemyHp}
                  round={phase.combat.round}
                  onAct={combatRound}
                />
              )}

              {currentNode.kind === "end" && (
                <div className="mt-2 rounded-md border bg-muted/40 p-3 text-sm">
                  Final: <b>{currentNode.outcome}</b>
                </div>
              )}
            </Card>
          )}
        </main>

        <aside className="flex flex-col gap-3">
          {player && (
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold">Personaje</span>
                <span className="flex items-center gap-1 text-sm">
                  <Heart className="h-4 w-4 text-destructive" />
                  {player.hp}/{player.maxHp}
                </span>
              </div>
              <Separator className="my-2" />
              <div className="grid grid-cols-2 gap-1 text-xs">
                {ATTRIBUTES.map((a) => {
                  const eff = effectiveAttrs(player)[a.value];
                  const base = player.attrs[a.value];
                  return (
                    <div key={a.value} className="flex justify-between">
                      <span className="text-muted-foreground">{a.label}</span>
                      <span>
                        {eff}
                        {eff !== base && (
                          <span className="ml-1 text-[10px] text-muted-foreground">
                            ({base >= 0 ? "+" : ""}
                            {eff - base})
                          </span>
                        )}
                      </span>
                    </div>
                  );
                })}
              </div>
              <Separator className="my-2" />
              <div className="text-xs">
                <div className="mb-1 font-semibold">Inventario</div>
                {player.inventory.length === 0 && (
                  <div className="text-muted-foreground">(vacío)</div>
                )}
                {player.inventory.map((inv) => (
                  <InventoryRow key={inv.itemId} item={itemsById.get(inv.itemId)} qty={inv.quantity} />
                ))}
              </div>
              {player.knownPhrases.size > 0 && (
                <>
                  <Separator className="my-2" />
                  <div className="text-xs">
                    <div className="mb-1 font-semibold">Conocimiento</div>
                    {[...player.knownPhrases].map((p) => (
                      <div key={p} className="text-muted-foreground">📜 {p}</div>
                    ))}
                  </div>
                </>
              )}
            </Card>
          )}

          <Card className="flex min-h-0 flex-1 flex-col p-3">
            <div className="mb-2 text-sm font-semibold">Registro</div>
            <ScrollArea className="h-[28rem]">
              <div className="flex flex-col gap-1 text-xs">
                {log.map((line, i) => (
                  <div key={i} className="text-muted-foreground">
                    {line}
                  </div>
                ))}
              </div>
            </ScrollArea>
          </Card>
        </aside>
      </div>
    </div>
  );
}

function InventoryRow({ item, qty }: { item: Item | undefined; qty: number }) {
  if (!item) return null;
  return (
    <div className="flex justify-between">
      <span>{item.name}</span>
      <span className="text-muted-foreground">x{qty}</span>
    </div>
  );
}

function CombatPanel({
  enemy,
  enemyHp,
  round,
  onAct,
}: {
  enemy: Enemy;
  enemyHp: number;
  round: number;
  onAct: (stance: Stance, action: "attack" | "flee") => void;
}) {
  const [stance, setStance] = useState<Stance>("normal");
  return (
    <div className="flex flex-col gap-3 rounded-md border bg-muted/30 p-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Swords className="h-4 w-4" />
          <span className="font-semibold">{enemy.name}</span>
          <Badge variant="outline">Ronda {round}</Badge>
        </div>
        <span className="flex items-center gap-1 text-sm">
          <Heart className="h-4 w-4 text-destructive" /> {enemyHp}/{enemy.hp}
        </span>
      </div>

      <div>
        <div className="mb-1 text-xs font-semibold uppercase text-muted-foreground">
          Postura
        </div>
        <div className="grid grid-cols-3 gap-2">
          {STANCES.map((s) => (
            <Button
              key={s.value}
              size="sm"
              variant={stance === s.value ? "default" : "outline"}
              onClick={() => setStance(s.value)}
              className="flex h-auto flex-col items-start py-2"
            >
              <span className="font-semibold">{s.label}</span>
              <span className="text-[10px] opacity-80">{s.description}</span>
            </Button>
          ))}
        </div>
      </div>

      <div className="flex gap-2">
        <Button className="flex-1" onClick={() => onAct(stance, "attack")}>
          <Swords className="h-4 w-4" /> Atacar
        </Button>
        <Button variant="outline" onClick={() => onAct(stance, "flee")}>
          Huir (DC {enemy.fleeDC})
        </Button>
      </div>
    </div>
  );
}
