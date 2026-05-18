import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Toaster } from "@/components/ui/sonner";
import { getPublishedStory, getMyRating, rateStory, type StoryRow } from "@/lib/stories-api";
import {
  ATTRIBUTES,
  type Attribute,
  type Enemy,
  type Item,
  type NodeData,
  type StoryMeta,
} from "@/lib/story-types";
import {
  STANCES,
  type Stance,
  followThrough,
  getTargetNodeId,
  rollD20,
} from "@/lib/story-runtime";
import { useAuth } from "@/lib/auth";
import { ArrowLeft, Heart, Dices, Star } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/play/$storyId")({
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
  | { kind: "loading" }
  | { kind: "idle" }
  | { kind: "node"; nodeId: string }
  | { kind: "combat"; nodeId: string; combat: CombatState }
  | { kind: "ended" };

function PlayPage() {
  const { storyId } = useParams({ from: "/play/$storyId" });
  const { user } = useAuth();
  const [story, setStory] = useState<StoryRow | null>(null);
  const [player, setPlayer] = useState<PlayerState | null>(null);
  const [phase, setPhase] = useState<Phase>({ kind: "loading" });
  const [log, setLog] = useState<string[]>([]);
  const [myRating, setMyRating] = useState<number | null>(null);

  useEffect(() => {
    getPublishedStory(storyId)
      .then((s) => {
        setStory(s);
        setPhase({ kind: "idle" });
      })
      .catch((e) => {
        console.error(e);
        toast.error("Historia no disponible");
      });
  }, [storyId]);

  useEffect(() => {
    if (user) getMyRating(storyId, user.id).then(setMyRating);
  }, [user, storyId]);

  const meta = (story?.meta ?? {}) as StoryMeta & { snapshot?: { items: Item[]; enemies: Enemy[] } };
  const snapshot = meta.snapshot ?? { items: [], enemies: [] };
  const nodes = (story?.nodes ?? {}) as Record<string, NodeData>;

  const itemsById = useMemo(() => new Map(snapshot.items.map((i) => [i.id, i])), [snapshot.items]);
  const enemiesById = useMemo(
    () => new Map(snapshot.enemies.map((e) => [e.id, e])),
    [snapshot.enemies],
  );

  function pushLog(line: string) {
    setLog((l) => [...l, line]);
  }

  function start() {
    if (!story || meta.startNodeId == null) return;
    const initial: PlayerState = {
      hp: meta.initialHp,
      maxHp: meta.initialHp,
      attrs: { ...meta.initialAttributes },
      inventory: meta.initialInventory.map((e) => ({ ...e })),
      knownPhrases: new Set(),
    };
    setPlayer(initial);
    setLog([`Empieza la aventura: ${story.title}`]);
    goToNode(String(meta.startNodeId), initial);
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
    const node = nodes[nodeId];
    if (!node) {
      pushLog("El camino se desvanece...");
      setPhase({ kind: "ended" });
      return;
    }
    if (node.kind === "event") {
      if (node.phrase.trim()) {
        const phrase = node.phrase.trim();
        if (!p.knownPhrases.has(phrase)) {
          const next = { ...p, knownPhrases: new Set([...p.knownPhrases, phrase]) };
          setPlayer(next);
          pushLog(`📜 Has aprendido: "${phrase}"`);
          const target = getTargetNodeId(story?.drawflow, nodeId, 0);
          if (target) goToNode(target, next);
          else setPhase({ kind: "ended" });
          return;
        }
      }
      const target = getTargetNodeId(story?.drawflow, nodeId, 0);
      if (target) goToNode(target, p);
      else setPhase({ kind: "ended" });
      return;
    }
    if (node.kind === "combat") {
      const enemy = node.enemyId ? enemiesById.get(node.enemyId) : null;
      if (!enemy) {
        const next = getTargetNodeId(story?.drawflow, nodeId, 0);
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
    const target = getTargetNodeId(story?.drawflow, nodeId, outputIndex);
    if (!target) {
      setPhase({ kind: "ended" });
      return;
    }
    goToNode(target, player);
  }

  function resolveSituationRoll(node: NodeData & { kind: "situation"; mode: "roll" }) {
    if (!player || phase.kind !== "node") return;
    const attrs = effectiveAttrs(player);
    const roll = rollD20();
    const total = roll + (attrs[node.attribute] ?? 0);
    const success = total >= node.dc;
    pushLog(
      `🎲 ${node.attribute}: d20(${roll}) + ${attrs[node.attribute]} = ${total} vs DC ${node.dc} → ${success ? "Éxito" : "Fallo"}`,
    );
    choose(phase.nodeId, success ? 0 : 1, success ? "Éxito" : "Fallo");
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
      pushLog(
        `🏃 Huida: d20(${roll}) + agi(${attrs.agilidad}) = ${total} vs DC ${enemy.fleeDC} → ${ok ? "Huyes" : "No escapas"}`,
      );
      if (ok) {
        finishCombat(phase.nodeId, 2, "Huida");
        return;
      }
      enemyAttack(enemy, attrs, st, phase.combat.enemyHp);
      return;
    }

    const atkRoll = rollD20();
    const atkTotal = atkRoll + attrs.fuerza + st.atk;
    const dc = 10 + enemy.defense;
    const hit = atkTotal >= dc;
    pushLog(
      `🗡️ [${st.label}] d20(${atkRoll}) + fue(${attrs.fuerza}) ${st.atk >= 0 ? "+" : ""}${st.atk} = ${atkTotal} vs ${dc} → ${hit ? `IMPACTO (${attrs.fuerza} daño)` : "FALLO"}`,
    );
    const newEnemyHp = hit ? phase.combat.enemyHp - Math.max(1, attrs.fuerza) : phase.combat.enemyHp;
    if (newEnemyHp <= 0) {
      pushLog(`💀 ${enemy.name} cae`);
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
      `👹 ${enemy.name}: d20(${roll}) + ${enemy.strength} = ${total} vs ${dc} → ${hit ? `IMPACTO (${enemy.damage})` : "FALLO"}`,
    );
    const newHp = hit ? player.hp - enemy.damage : player.hp;
    const nextPlayer = { ...player, hp: newHp };
    setPlayer(nextPlayer);
    if (newHp <= 0) {
      pushLog("☠️ Has caído");
      finishCombat(phase.nodeId, 1, "Derrota");
      return;
    }
    setPhase({
      ...phase,
      combat: { ...phase.combat, enemyHp: nextEnemyHp, round: phase.combat.round + 1 },
    });
  }

  function finishCombat(nodeId: string, outputIndex: number, label: string) {
    if (!player) return;
    pushLog(`→ ${label}`);
    const target = getTargetNodeId(story?.drawflow, nodeId, outputIndex);
    if (!target) {
      setPhase({ kind: "ended" });
      return;
    }
    goToNode(target, player);
  }

  function pickTreasure(node: NodeData & { kind: "treasure" }) {
    if (!player) return;
    const valid = node.pool.filter((p) => p.itemId);
    if (valid.length > 0) {
      const pick = valid[Math.floor(Math.random() * valid.length)];
      const it = itemsById.get(pick.itemId!);
      if (it) {
        const inv = [...player.inventory];
        const ex = inv.find((e) => e.itemId === it.id);
        if (ex) ex.quantity += pick.quantity;
        else inv.push({ itemId: it.id, quantity: pick.quantity });
        const nextHp = Math.min(player.maxHp, player.hp + (it.hpModifier || 0));
        const next = { ...player, inventory: inv, hp: nextHp };
        setPlayer(next);
        pushLog(`🎁 Encuentras: ${it.name} x${pick.quantity}`);
        const target = getTargetNodeId(story?.drawflow, phase.kind === "node" ? phase.nodeId : "", 0);
        if (target) goToNode(target, next);
        else setPhase({ kind: "ended" });
        return;
      }
    }
    const target = getTargetNodeId(story?.drawflow, phase.kind === "node" ? phase.nodeId : "", 0);
    if (target) goToNode(target, player);
    else setPhase({ kind: "ended" });
  }

  useEffect(() => {
    if (phase.kind === "node" && player) {
      const node = nodes[phase.nodeId];
      if (node?.kind === "treasure") {
        const t = setTimeout(() => pickTreasure(node), 50);
        return () => clearTimeout(t);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase.kind === "node" ? phase.nodeId : null]);

  async function submitRating(r: number) {
    if (!user) {
      toast.error("Inicia sesión para valorar");
      return;
    }
    try {
      await rateStory(storyId, user.id, r);
      setMyRating(r);
      toast.success("Valoración guardada");
    } catch (e) {
      console.error(e);
      toast.error("Error al valorar");
    }
  }

  const currentNode: NodeData | null =
    phase.kind === "node" || phase.kind === "combat" ? nodes[phase.nodeId] ?? null : null;

  if (phase.kind === "loading") return <div className="p-8">Cargando…</div>;
  if (!story) return <div className="p-8">Historia no disponible.</div>;

  const avgRating =
    story.rating_count > 0 ? (story.rating_sum / story.rating_count).toFixed(1) : "—";

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="flex items-center justify-between border-b bg-card px-4 py-2">
        <div className="flex items-center gap-2">
          <Button asChild size="sm" variant="ghost">
            <Link to="/explore">
              <ArrowLeft className="h-3 w-3" /> Explorar
            </Link>
          </Button>
          <h1 className="text-base font-semibold">{story.title}</h1>
          <Badge variant="secondary">⭐ {avgRating}</Badge>
        </div>
        {phase.kind !== "idle" && (
          <Button size="sm" variant="outline" onClick={reset}>
            Reiniciar
          </Button>
        )}
      </header>

      <div className="mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 gap-4 p-4 md:grid-cols-[1fr_22rem]">
        <main className="flex flex-col gap-4">
          {phase.kind === "idle" && (
            <Card className="p-6">
              <h2 className="text-xl font-semibold">Listo para jugar</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Tu personaje empieza con {meta.initialHp} HP.
              </p>
              {meta.startNodeId == null ? (
                <p className="mt-4 text-sm text-destructive">
                  Esta historia no tiene nodo de inicio definido.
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
                <p className="whitespace-pre-wrap text-sm leading-relaxed">{currentNode.text}</p>
              )}

              {currentNode.kind === "situation" && currentNode.mode === "choices" && (
                <div className="flex flex-col gap-2">
                  {currentNode.options.map((opt, i) => {
                    const targetId = getTargetNodeId(
                      story.drawflow,
                      phase.kind === "node" ? phase.nodeId : "",
                      i,
                    );
                    const resolved = targetId
                      ? followThrough(story.drawflow, nodes, targetId)
                      : null;
                    const resolvedNode = resolved ? nodes[resolved] : null;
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
                <Button onClick={() => resolveSituationRoll(currentNode)}>
                  <Dices className="h-4 w-4" /> Tirar d20 ({currentNode.attribute} · DC{" "}
                  {currentNode.dc})
                </Button>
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

          {(phase.kind === "ended" || phase.kind === "idle") && (
            <Card className="p-4">
              <div className="mb-2 text-sm font-semibold">Valora esta aventura</div>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    onClick={() => submitRating(n)}
                    className="rounded p-1 hover:bg-muted"
                    aria-label={`${n} estrellas`}
                  >
                    <Star
                      className={`h-6 w-6 ${
                        myRating && n <= myRating
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-muted-foreground"
                      }`}
                    />
                  </button>
                ))}
              </div>
              {!user && (
                <p className="mt-2 text-xs text-muted-foreground">
                  <Link to="/login" className="underline">Inicia sesión</Link> para valorar.
                </p>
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
                {player.inventory.length === 0 ? (
                  <div className="text-muted-foreground">vacío</div>
                ) : (
                  player.inventory.map((inv) => {
                    const it = itemsById.get(inv.itemId);
                    return (
                      <div key={inv.itemId} className="flex justify-between">
                        <span>{it?.name ?? inv.itemId}</span>
                        <span className="text-muted-foreground">x{inv.quantity}</span>
                      </div>
                    );
                  })
                )}
              </div>
            </Card>
          )}
          <Card className="flex-1 p-3">
            <div className="mb-2 text-xs font-semibold uppercase text-muted-foreground">Log</div>
            <ScrollArea className="h-[400px]">
              <div className="flex flex-col gap-1 pr-2 text-xs">
                {log.map((l, i) => (
                  <div key={i}>{l}</div>
                ))}
              </div>
            </ScrollArea>
          </Card>
        </aside>
      </div>
      <Toaster richColors position="bottom-right" />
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
      <div className="flex items-center justify-between text-sm">
        <span>
          <b>{enemy.name}</b> · HP {enemyHp}/{enemy.hp}
        </span>
        <Badge variant="outline">Ronda {round}</Badge>
      </div>
      <div>
        <div className="mb-1 text-xs font-semibold">Postura</div>
        <div className="grid grid-cols-3 gap-1">
          {STANCES.map((s) => (
            <Button
              key={s.value}
              size="sm"
              variant={stance === s.value ? "default" : "outline"}
              onClick={() => setStance(s.value)}
              className="text-xs"
            >
              {s.label}
            </Button>
          ))}
        </div>
        <div className="mt-1 text-[10px] text-muted-foreground">
          {STANCES.find((s) => s.value === stance)?.description}
        </div>
      </div>
      <div className="flex gap-2">
        <Button className="flex-1" onClick={() => onAct(stance, "attack")}>
          Atacar
        </Button>
        <Button variant="outline" onClick={() => onAct(stance, "flee")}>
          Huir
        </Button>
      </div>
    </div>
  );
}
