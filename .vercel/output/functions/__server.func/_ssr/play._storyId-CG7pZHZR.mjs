import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { e as useParams, L as Link } from "../_libs/tanstack__react-router.mjs";
import { B as Button, c as cn } from "./button-Cz8PAkJh.mjs";
import { C as Card } from "./card-BbF6o9Kw.mjs";
import { B as Badge } from "./badge-B5fVHV-F.mjs";
import { S as ScrollArea } from "./scroll-area-DYUBqZyN.mjs";
import { R as Root } from "../_libs/radix-ui__react-separator.mjs";
import { T as Toaster } from "./sonner-DeNSN9-c.mjs";
import { g as getPublishedStory, a as getMyRating, A as ATTRIBUTES, r as rateStory } from "./stories-api-BSVbQe7_.mjs";
import { u as useAuth } from "./router-BFC3U6k7.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { A as ArrowLeft, D as Dices, S as Star, H as Heart } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "../_libs/radix-ui__react-slot.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
import "../_libs/class-variance-authority.mjs";
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
import "../_libs/radix-ui__react-scroll-area.mjs";
import "../_libs/radix-ui__react-primitive.mjs";
import "../_libs/radix-ui__react-presence.mjs";
import "../_libs/@radix-ui/react-use-layout-effect+[...].mjs";
import "../_libs/radix-ui__react-context.mjs";
import "../_libs/@radix-ui/react-use-callback-ref+[...].mjs";
import "../_libs/radix-ui__react-direction.mjs";
import "../_libs/radix-ui__number.mjs";
import "../_libs/radix-ui__primitive.mjs";
import "./client-xzEJ2XIj.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
const Separator = reactExports.forwardRef(({ className, orientation = "horizontal", decorative = true, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  Root,
  {
    ref,
    decorative,
    orientation,
    className: cn(
      "shrink-0 bg-border",
      orientation === "horizontal" ? "h-[1px] w-full" : "h-full w-[1px]",
      className
    ),
    ...props
  }
));
Separator.displayName = Root.displayName;
function getTargetNodeId(drawflow, fromNodeId, outputIndex) {
  const data = drawflow?.drawflow?.Home?.data;
  if (!data) return null;
  const node = data[fromNodeId];
  if (!node?.outputs) return null;
  const port = node.outputs[`output_${outputIndex + 1}`];
  const conn = port?.connections?.[0];
  return conn ? String(conn.node) : null;
}
const STANCES = [
  { value: "offensive", label: "Ofensiva", atk: 2, def: -1, description: "+2 ataque · −1 defensa" },
  { value: "defensive", label: "Defensiva", atk: -1, def: 2, description: "−1 ataque · +2 defensa" },
  { value: "normal", label: "Normal", atk: 0, def: 0, description: "Sin modificadores" }
];
function rollD20() {
  return Math.floor(Math.random() * 20) + 1;
}
function followThrough(drawflow, nodes, startId) {
  let current = startId;
  const guard = /* @__PURE__ */ new Set();
  while (current && nodes[current]?.kind === "event" && !guard.has(current)) {
    guard.add(current);
    current = getTargetNodeId(drawflow, current, 0);
  }
  return current;
}
function PlayPage() {
  const {
    storyId
  } = useParams({
    from: "/play/$storyId"
  });
  const {
    user
  } = useAuth();
  const [story, setStory] = reactExports.useState(null);
  const [player, setPlayer] = reactExports.useState(null);
  const [phase, setPhase] = reactExports.useState({
    kind: "loading"
  });
  const [log, setLog] = reactExports.useState([]);
  const [myRating, setMyRating] = reactExports.useState(null);
  reactExports.useEffect(() => {
    getPublishedStory(storyId).then((s) => {
      setStory(s);
      setPhase({
        kind: "idle"
      });
    }).catch((e) => {
      console.error(e);
      toast.error("Historia no disponible");
    });
  }, [storyId]);
  reactExports.useEffect(() => {
    if (user) getMyRating(storyId, user.id).then(setMyRating);
  }, [user, storyId]);
  const meta = story?.meta ?? {};
  const snapshot = meta.snapshot ?? {
    items: [],
    enemies: []
  };
  const nodes = story?.nodes ?? {};
  const itemsById = reactExports.useMemo(() => new Map(snapshot.items.map((i) => [i.id, i])), [snapshot.items]);
  const enemiesById = reactExports.useMemo(() => new Map(snapshot.enemies.map((e) => [e.id, e])), [snapshot.enemies]);
  function pushLog(line) {
    setLog((l) => [...l, line]);
  }
  function start() {
    if (!story || meta.startNodeId == null) return;
    const initial = {
      hp: meta.initialHp,
      maxHp: meta.initialHp,
      attrs: {
        ...meta.initialAttributes
      },
      inventory: meta.initialInventory.map((e) => ({
        ...e
      })),
      knownPhrases: /* @__PURE__ */ new Set()
    };
    setPlayer(initial);
    setLog([`Empieza la aventura: ${story.title}`]);
    goToNode(String(meta.startNodeId), initial);
  }
  function reset() {
    setPlayer(null);
    setPhase({
      kind: "idle"
    });
    setLog([]);
  }
  function effectiveAttrs(p) {
    const out = {
      ...p.attrs
    };
    for (const inv of p.inventory) {
      const it = itemsById.get(inv.itemId);
      if (!it || it.consumable) continue;
      for (const [k, v] of Object.entries(it.modifiers)) {
        if (v) out[k] = (out[k] ?? 0) + v;
      }
    }
    return out;
  }
  function goToNode(nodeId, p) {
    const node = nodes[nodeId];
    if (!node) {
      pushLog("El camino se desvanece...");
      setPhase({
        kind: "ended"
      });
      return;
    }
    if (node.kind === "event") {
      if (node.phrase.trim()) {
        const phrase = node.phrase.trim();
        if (!p.knownPhrases.has(phrase)) {
          const next = {
            ...p,
            knownPhrases: /* @__PURE__ */ new Set([...p.knownPhrases, phrase])
          };
          setPlayer(next);
          pushLog(`📜 Has aprendido: "${phrase}"`);
          const target2 = getTargetNodeId(story?.drawflow, nodeId, 0);
          if (target2) goToNode(target2, next);
          else setPhase({
            kind: "ended"
          });
          return;
        }
      }
      const target = getTargetNodeId(story?.drawflow, nodeId, 0);
      if (target) goToNode(target, p);
      else setPhase({
        kind: "ended"
      });
      return;
    }
    if (node.kind === "combat") {
      const enemy = node.enemyId ? enemiesById.get(node.enemyId) : null;
      if (!enemy) {
        const next = getTargetNodeId(story?.drawflow, nodeId, 0);
        if (next) goToNode(next, p);
        else setPhase({
          kind: "ended"
        });
        return;
      }
      pushLog(`⚔️ ${node.title}: aparece ${enemy.name} (HP ${enemy.hp})`);
      setPhase({
        kind: "combat",
        nodeId,
        combat: {
          enemyId: enemy.id,
          enemyHp: enemy.hp,
          round: 1
        }
      });
      return;
    }
    setPhase({
      kind: "node",
      nodeId
    });
  }
  function choose(nodeId, outputIndex, label) {
    if (!player) return;
    pushLog(`→ ${label}`);
    const target = getTargetNodeId(story?.drawflow, nodeId, outputIndex);
    if (!target) {
      setPhase({
        kind: "ended"
      });
      return;
    }
    goToNode(target, player);
  }
  function resolveSituationRoll(node) {
    if (!player || phase.kind !== "node") return;
    const attrs = effectiveAttrs(player);
    const roll = rollD20();
    const total = roll + (attrs[node.attribute] ?? 0);
    const success = total >= node.dc;
    pushLog(`🎲 ${node.attribute}: d20(${roll}) + ${attrs[node.attribute]} = ${total} vs DC ${node.dc} → ${success ? "Éxito" : "Fallo"}`);
    choose(phase.nodeId, success ? 0 : 1, success ? "Éxito" : "Fallo");
  }
  function combatRound(stance, action) {
    if (phase.kind !== "combat" || !player) return;
    const enemy = enemiesById.get(phase.combat.enemyId);
    if (!enemy) return;
    const st = STANCES.find((s) => s.value === stance);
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
      enemyAttack(enemy, attrs, st, phase.combat.enemyHp);
      return;
    }
    const atkRoll = rollD20();
    const atkTotal = atkRoll + attrs.fuerza + st.atk;
    const dc = 10 + enemy.defense;
    const hit = atkTotal >= dc;
    pushLog(`🗡️ [${st.label}] d20(${atkRoll}) + fue(${attrs.fuerza}) ${st.atk >= 0 ? "+" : ""}${st.atk} = ${atkTotal} vs ${dc} → ${hit ? `IMPACTO (${attrs.fuerza} daño)` : "FALLO"}`);
    const newEnemyHp = hit ? phase.combat.enemyHp - Math.max(1, attrs.fuerza) : phase.combat.enemyHp;
    if (newEnemyHp <= 0) {
      pushLog(`💀 ${enemy.name} cae`);
      finishCombat(phase.nodeId, 0, "Victoria");
      return;
    }
    enemyAttack(enemy, attrs, st, newEnemyHp);
  }
  function enemyAttack(enemy, attrs, st, nextEnemyHp) {
    if (!player || phase.kind !== "combat") return;
    const roll = rollD20();
    const total = roll + enemy.strength;
    const dc = 10 + attrs.agilidad + st.def;
    const hit = total >= dc;
    pushLog(`👹 ${enemy.name}: d20(${roll}) + ${enemy.strength} = ${total} vs ${dc} → ${hit ? `IMPACTO (${enemy.damage})` : "FALLO"}`);
    const newHp = hit ? player.hp - enemy.damage : player.hp;
    const nextPlayer = {
      ...player,
      hp: newHp
    };
    setPlayer(nextPlayer);
    if (newHp <= 0) {
      pushLog("☠️ Has caído");
      finishCombat(phase.nodeId, 1, "Derrota");
      return;
    }
    setPhase({
      ...phase,
      combat: {
        ...phase.combat,
        enemyHp: nextEnemyHp,
        round: phase.combat.round + 1
      }
    });
  }
  function finishCombat(nodeId, outputIndex, label) {
    if (!player) return;
    pushLog(`→ ${label}`);
    const target = getTargetNodeId(story?.drawflow, nodeId, outputIndex);
    if (!target) {
      setPhase({
        kind: "ended"
      });
      return;
    }
    goToNode(target, player);
  }
  function pickTreasure(node) {
    if (!player) return;
    const valid = node.pool.filter((p) => p.itemId);
    if (valid.length > 0) {
      const pick = valid[Math.floor(Math.random() * valid.length)];
      const it = itemsById.get(pick.itemId);
      if (it) {
        const inv = [...player.inventory];
        const ex = inv.find((e) => e.itemId === it.id);
        if (ex) ex.quantity += pick.quantity;
        else inv.push({
          itemId: it.id,
          quantity: pick.quantity
        });
        const nextHp = Math.min(player.maxHp, player.hp + (it.hpModifier || 0));
        const next = {
          ...player,
          inventory: inv,
          hp: nextHp
        };
        setPlayer(next);
        pushLog(`🎁 Encuentras: ${it.name} x${pick.quantity}`);
        const target2 = getTargetNodeId(story?.drawflow, phase.kind === "node" ? phase.nodeId : "", 0);
        if (target2) goToNode(target2, next);
        else setPhase({
          kind: "ended"
        });
        return;
      }
    }
    const target = getTargetNodeId(story?.drawflow, phase.kind === "node" ? phase.nodeId : "", 0);
    if (target) goToNode(target, player);
    else setPhase({
      kind: "ended"
    });
  }
  reactExports.useEffect(() => {
    if (phase.kind === "node" && player) {
      const node = nodes[phase.nodeId];
      if (node?.kind === "treasure") {
        const t = setTimeout(() => pickTreasure(node), 50);
        return () => clearTimeout(t);
      }
    }
  }, [phase.kind === "node" ? phase.nodeId : null]);
  async function submitRating(r) {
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
  const currentNode = phase.kind === "node" || phase.kind === "combat" ? nodes[phase.nodeId] ?? null : null;
  if (phase.kind === "loading") return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-8", children: "Cargando…" });
  if (!story) return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-8", children: "Historia no disponible." });
  const avgRating = story.rating_count > 0 ? (story.rating_sum / story.rating_count).toFixed(1) : "—";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-h-screen flex-col bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "flex items-center justify-between border-b bg-card px-4 py-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, size: "sm", variant: "ghost", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/explore", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-3 w-3" }),
          " Explorar"
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-base font-semibold", children: story.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", children: [
          "⭐ ",
          avgRating
        ] })
      ] }),
      phase.kind !== "idle" && /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", variant: "outline", onClick: reset, children: "Reiniciar" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 gap-4 p-4 md:grid-cols-[1fr_22rem]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "flex flex-col gap-4", children: [
        phase.kind === "idle" && /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-semibold", children: "Listo para jugar" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-2 text-sm text-muted-foreground", children: [
            "Tu personaje empieza con ",
            meta.initialHp,
            " HP."
          ] }),
          meta.startNodeId == null ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-sm text-destructive", children: "Esta historia no tiene nodo de inicio definido." }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "mt-4", onClick: start, children: "Empezar aventura" })
        ] }),
        phase.kind === "ended" && /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-semibold", children: "Fin de la partida" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "mt-4", onClick: reset, children: "Volver al inicio" })
        ] }),
        currentNode && player && /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "flex flex-col gap-4 p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", children: currentNode.kind === "situation" ? "Situación" : currentNode.kind === "combat" ? "Combate" : currentNode.kind === "treasure" ? "Tesoro" : "Fin" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-semibold", children: currentNode.title })
          ] }),
          currentNode.text && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "whitespace-pre-wrap text-sm leading-relaxed", children: currentNode.text }),
          currentNode.kind === "situation" && currentNode.mode === "choices" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2", children: currentNode.options.map((opt, i) => {
            const targetId = getTargetNodeId(story.drawflow, phase.kind === "node" ? phase.nodeId : "", i);
            const resolved = targetId ? followThrough(story.drawflow, nodes, targetId) : null;
            const resolvedNode = resolved ? nodes[resolved] : null;
            const gate = resolvedNode?.requiredEventPhrase;
            const blocked = !!gate && !player.knownPhrases.has(gate);
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "outline", className: "justify-start", disabled: blocked, onClick: () => choose(phase.kind === "node" ? phase.nodeId : "", i, opt.label), children: [
              opt.label,
              blocked && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto text-[10px] text-muted-foreground", children: "🔒 requiere evento" })
            ] }, opt.id);
          }) }),
          currentNode.kind === "situation" && currentNode.mode === "roll" && /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { onClick: () => resolveSituationRoll(currentNode), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Dices, { className: "h-4 w-4" }),
            " Tirar d20 (",
            currentNode.attribute,
            " · DC",
            " ",
            currentNode.dc,
            ")"
          ] }),
          currentNode.kind === "combat" && phase.kind === "combat" && /* @__PURE__ */ jsxRuntimeExports.jsx(CombatPanel, { enemy: enemiesById.get(phase.combat.enemyId), enemyHp: phase.combat.enemyHp, round: phase.combat.round, onAct: combatRound }),
          currentNode.kind === "end" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 rounded-md border bg-muted/40 p-3 text-sm", children: [
            "Final: ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: currentNode.outcome })
          ] })
        ] }),
        (phase.kind === "ended" || phase.kind === "idle") && /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-2 text-sm font-semibold", children: "Valora esta aventura" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1", children: [1, 2, 3, 4, 5].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => submitRating(n), className: "rounded p-1 hover:bg-muted", "aria-label": `${n} estrellas`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: `h-6 w-6 ${myRating && n <= myRating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"}` }) }, n)) }),
          !user && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-2 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/login", className: "underline", children: "Inicia sesión" }),
            " para valorar."
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "flex flex-col gap-3", children: [
        player && /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold", children: "Personaje" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "h-4 w-4 text-destructive" }),
              player.hp,
              "/",
              player.maxHp
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "my-2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-1 text-xs", children: ATTRIBUTES.map((a) => {
            const eff = effectiveAttrs(player)[a.value];
            const base = player.attrs[a.value];
            return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: a.label }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                eff,
                eff !== base && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-1 text-[10px] text-muted-foreground", children: [
                  "(",
                  base >= 0 ? "+" : "",
                  eff - base,
                  ")"
                ] })
              ] })
            ] }, a.value);
          }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "my-2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-1 font-semibold", children: "Inventario" }),
            player.inventory.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground", children: "vacío" }) : player.inventory.map((inv) => {
              const it = itemsById.get(inv.itemId);
              return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: it?.name ?? inv.itemId }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                  "x",
                  inv.quantity
                ] })
              ] }, inv.itemId);
            })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "flex-1 p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-2 text-xs font-semibold uppercase text-muted-foreground", children: "Log" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollArea, { className: "h-[400px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-1 pr-2 text-xs", children: log.map((l, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: l }, i)) }) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Toaster, { richColors: true, position: "bottom-right" })
  ] });
}
function CombatPanel({
  enemy,
  enemyHp,
  round,
  onAct
}) {
  const [stance, setStance] = reactExports.useState("normal");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3 rounded-md border bg-muted/30 p-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: enemy.name }),
        " · HP ",
        enemyHp,
        "/",
        enemy.hp
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "outline", children: [
        "Ronda ",
        round
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-1 text-xs font-semibold", children: "Postura" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-1", children: STANCES.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", variant: stance === s.value ? "default" : "outline", onClick: () => setStance(s.value), className: "text-xs", children: s.label }, s.value)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-[10px] text-muted-foreground", children: STANCES.find((s) => s.value === stance)?.description })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "flex-1", onClick: () => onAct(stance, "attack"), children: "Atacar" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", onClick: () => onAct(stance, "flee"), children: "Huir" })
    ] })
  ] });
}
export {
  PlayPage as component
};
