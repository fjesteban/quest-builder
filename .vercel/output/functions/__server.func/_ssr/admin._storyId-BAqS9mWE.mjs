import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { e as useParams, d as useNavigate } from "../_libs/tanstack__react-router.mjs";
import { T as Toaster } from "./sonner-DeNSN9-c.mjs";
import { B as Button, c as cn } from "./button-Cz8PAkJh.mjs";
import { C as Card } from "./card-BbF6o9Kw.mjs";
import { R as Root2, L as List, T as Trigger, C as Content } from "../_libs/radix-ui__react-tabs.mjs";
import { S as ScrollArea } from "./scroll-area-DYUBqZyN.mjs";
import { I as Input, L as Label } from "./label-B3OpQAUx.mjs";
import { R as Root2$1, V as Value, T as Trigger$1, I as Icon, P as Portal$1, C as Content2, a as Viewport, b as Item, c as ItemIndicator, d as ItemText, S as ScrollUpButton, e as ScrollDownButton, L as Label$1, f as Separator } from "../_libs/radix-ui__react-select.mjs";
import { e as getStory, u as updateStory, D as DEFAULT_META, o as outputsFor, p as publishStory, f as unpublishStory, m as migrateItemType, h as outputLabels, I as ITEM_TYPES, A as ATTRIBUTES, i as defaultDataFor, j as collectEventPhrases } from "./stories-api-BSVbQe7_.mjs";
import { u as useAuth } from "./router-BFC3U6k7.mjs";
import { s as supabase } from "./client-xzEJ2XIj.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { R as Root$1, T as Thumb } from "../_libs/radix-ui__react-switch.mjs";
import { R as Root, P as Portal, C as Content$1, a as Close, T as Title, O as Overlay, D as Description } from "../_libs/radix-ui__react-dialog.mjs";
import { P as Play, b as Download, c as Upload, Z as ZoomIn, d as ZoomOut, M as Maximize, a as Plus, T as Trash2, e as Pencil, S as Star, I as ImagePlus, X, f as ChevronDown, g as Check, h as ChevronUp } from "../_libs/lucide-react.mjs";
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
import "../_libs/radix-ui__primitive.mjs";
import "../_libs/radix-ui__react-context.mjs";
import "../_libs/radix-ui__react-roving-focus.mjs";
import "../_libs/radix-ui__react-collection.mjs";
import "../_libs/radix-ui__react-id.mjs";
import "../_libs/@radix-ui/react-use-layout-effect+[...].mjs";
import "../_libs/radix-ui__react-primitive.mjs";
import "../_libs/@radix-ui/react-use-callback-ref+[...].mjs";
import "../_libs/@radix-ui/react-use-controllable-state+[...].mjs";
import "../_libs/radix-ui__react-direction.mjs";
import "../_libs/radix-ui__react-presence.mjs";
import "../_libs/radix-ui__react-scroll-area.mjs";
import "../_libs/radix-ui__number.mjs";
import "../_libs/radix-ui__react-label.mjs";
import "../_libs/@radix-ui/react-dismissable-layer+[...].mjs";
import "../_libs/@radix-ui/react-use-escape-keydown+[...].mjs";
import "../_libs/radix-ui__react-focus-guards.mjs";
import "../_libs/radix-ui__react-focus-scope.mjs";
import "../_libs/radix-ui__react-popper.mjs";
import "../_libs/floating-ui__react-dom.mjs";
import "../_libs/floating-ui__dom.mjs";
import "../_libs/floating-ui__core.mjs";
import "../_libs/floating-ui__utils.mjs";
import "../_libs/radix-ui__react-arrow.mjs";
import "../_libs/radix-ui__react-use-size.mjs";
import "../_libs/radix-ui__react-portal.mjs";
import "../_libs/radix-ui__react-use-previous.mjs";
import "../_libs/@radix-ui/react-visually-hidden+[...].mjs";
import "../_libs/aria-hidden.mjs";
import "../_libs/react-remove-scroll.mjs";
import "tslib";
import "../_libs/react-remove-scroll-bar.mjs";
import "../_libs/react-style-singleton.mjs";
import "../_libs/get-nonce.mjs";
import "../_libs/use-sidecar.mjs";
import "../_libs/use-callback-ref.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "../_libs/supabase__functions-js.mjs";
const Tabs = Root2;
const TabsList = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  List,
  {
    ref,
    className: cn(
      "inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground",
      className
    ),
    ...props
  }
));
TabsList.displayName = List.displayName;
const TabsTrigger = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  Trigger,
  {
    ref,
    className: cn(
      "inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow",
      className
    ),
    ...props
  }
));
TabsTrigger.displayName = Trigger.displayName;
const TabsContent = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  Content,
  {
    ref,
    className: cn(
      "mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      className
    ),
    ...props
  }
));
TabsContent.displayName = Content.displayName;
const PALETTE = [
  { kind: "situation", label: "Situación", desc: "Texto + opciones o tirada", color: "bg-chart-2/15 border-chart-2/40" },
  { kind: "combat", label: "Combate", desc: "Enemigo + 3 salidas", color: "bg-chart-1/15 border-chart-1/40" },
  { kind: "treasure", label: "Tesoro", desc: "Añade un objeto al inventario", color: "bg-chart-3/15 border-chart-3/40" },
  { kind: "event", label: "Evento", desc: "Frase clave para desbloquear nodos", color: "bg-chart-5/15 border-chart-5/40" },
  { kind: "end", label: "Fin de partida", desc: "Sin salidas", color: "bg-chart-4/15 border-chart-4/40" }
];
function NodePalette() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2 p-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground", children: "Nodos" }),
    PALETTE.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Card,
      {
        draggable: true,
        onDragStart: (e) => {
          e.dataTransfer.setData("application/x-node-kind", p.kind);
          e.dataTransfer.effectAllowed = "move";
        },
        className: `cursor-grab border p-3 transition-shadow hover:shadow-md active:cursor-grabbing ${p.color}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold", children: p.label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: p.desc })
        ]
      },
      p.kind
    ))
  ] });
}
const Textarea = reactExports.forwardRef(
  ({ className, ...props }, ref) => {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "textarea",
      {
        className: cn(
          "flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          className
        ),
        ref,
        ...props
      }
    );
  }
);
Textarea.displayName = "Textarea";
const Select = Root2$1;
const SelectValue = Value;
const SelectTrigger = reactExports.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
  Trigger$1,
  {
    ref,
    className: cn(
      "flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background data-[placeholder]:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1",
      className
    ),
    ...props,
    children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-4 w-4 opacity-50" }) })
    ]
  }
));
SelectTrigger.displayName = Trigger$1.displayName;
const SelectScrollUpButton = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  ScrollUpButton,
  {
    ref,
    className: cn("flex cursor-default items-center justify-center py-1", className),
    ...props,
    children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "h-4 w-4" })
  }
));
SelectScrollUpButton.displayName = ScrollUpButton.displayName;
const SelectScrollDownButton = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  ScrollDownButton,
  {
    ref,
    className: cn("flex cursor-default items-center justify-center py-1", className),
    ...props,
    children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-4 w-4" })
  }
));
SelectScrollDownButton.displayName = ScrollDownButton.displayName;
const SelectContent = reactExports.forwardRef(({ className, children, position = "popper", ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(Portal$1, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
  Content2,
  {
    ref,
    className: cn(
      "relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-select-content-transform-origin)",
      position === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
      className
    ),
    position,
    ...props,
    children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectScrollUpButton, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Viewport,
        {
          className: cn(
            "p-1",
            position === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"
          ),
          children
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectScrollDownButton, {})
    ]
  }
) }));
SelectContent.displayName = Content2.displayName;
const SelectLabel = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  Label$1,
  {
    ref,
    className: cn("px-2 py-1.5 text-sm font-semibold", className),
    ...props
  }
));
SelectLabel.displayName = Label$1.displayName;
const SelectItem = reactExports.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
  Item,
  {
    ref,
    className: cn(
      "relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      className
    ),
    ...props,
    children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute right-2 flex h-3.5 w-3.5 items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ItemIndicator, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-4 w-4" }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ItemText, { children })
    ]
  }
));
SelectItem.displayName = Item.displayName;
const SelectSeparator = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  Separator,
  {
    ref,
    className: cn("-mx-1 my-1 h-px bg-muted", className),
    ...props
  }
));
SelectSeparator.displayName = Separator.displayName;
const empty = {
  currentStoryId: null,
  meta: DEFAULT_META,
  enemies: [],
  items: [],
  nodes: {},
  drawflow: null
};
const listeners = /* @__PURE__ */ new Set();
let state = empty;
function emit() {
  listeners.forEach((l) => l());
}
let persistCb = null;
function setPersistCallback(cb) {
  persistCb = cb;
}
function notify() {
  emit();
  if (persistCb) persistCb(state);
}
const storyStore = {
  subscribe(cb) {
    listeners.add(cb);
    return () => listeners.delete(cb);
  },
  get() {
    return state;
  },
  reset() {
    state = empty;
    emit();
  },
  hydrate(opts) {
    state = {
      currentStoryId: opts.storyId,
      meta: { ...DEFAULT_META, ...opts.meta },
      nodes: opts.nodes ?? {},
      drawflow: opts.drawflow ?? null,
      items: opts.items ?? [],
      enemies: opts.enemies ?? []
    };
    emit();
  },
  setMeta(patch) {
    state = { ...state, meta: { ...state.meta, ...patch } };
    notify();
  },
  setNode(id, data) {
    state = { ...state, nodes: { ...state.nodes, [id]: data } };
    notify();
  },
  removeNode(id) {
    const { [id]: _drop, ...rest } = state.nodes;
    state = { ...state, nodes: rest };
    if (state.meta.startNodeId === Number(id)) {
      state = { ...state, meta: { ...state.meta, startNodeId: null } };
    }
    notify();
  },
  setDrawflow(data) {
    state = { ...state, drawflow: data };
    notify();
  },
  // Local cache mutators for the library (Supabase writes are handled by the caller)
  addItemLocal(item) {
    state = { ...state, items: [...state.items, item] };
    emit();
  },
  updateItemLocal(id, patch) {
    state = {
      ...state,
      items: state.items.map((i) => i.id === id ? { ...i, ...patch } : i)
    };
    emit();
  },
  removeItemLocal(id) {
    state = { ...state, items: state.items.filter((i) => i.id !== id) };
    emit();
  },
  addEnemyLocal(enemy) {
    state = { ...state, enemies: [...state.enemies, enemy] };
    emit();
  },
  updateEnemyLocal(id, patch) {
    state = {
      ...state,
      enemies: state.enemies.map((e) => e.id === id ? { ...e, ...patch } : e)
    };
    emit();
  },
  removeEnemyLocal(id) {
    state = { ...state, enemies: state.enemies.filter((e) => e.id !== id) };
    emit();
  },
  replaceAll(file) {
    state = {
      ...state,
      meta: { ...DEFAULT_META, ...file.meta },
      nodes: file.nodes ?? {},
      drawflow: file.drawflow ?? null
    };
    notify();
  },
  exportJson() {
    const file = {
      version: 1,
      meta: state.meta,
      enemies: state.enemies,
      items: state.items,
      nodes: state.nodes,
      drawflow: state.drawflow
    };
    return JSON.stringify(file, null, 2);
  }
};
function useStory() {
  return reactExports.useSyncExternalStore(
    storyStore.subscribe,
    storyStore.get,
    () => empty
  );
}
function NodeInspector({ selectedId, onDelete }) {
  const { nodes, enemies, items, meta } = useStory();
  if (selectedId === null) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 text-sm text-muted-foreground", children: "Selecciona un nodo del canvas para editarlo." });
  }
  const data = nodes[String(selectedId)];
  if (!data) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 text-sm text-muted-foreground", children: "Nodo sin datos. Recarga la página." });
  }
  const update = (patch) => storyStore.setNode(String(selectedId), { ...data, ...patch });
  const isStart = meta.startNodeId === selectedId;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3 p-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] uppercase tracking-wider text-muted-foreground", children: [
        "Nodo #",
        selectedId,
        " · ",
        data.kind
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            size: "icon",
            variant: isStart ? "default" : "outline",
            className: "h-7 w-7",
            title: "Marcar como inicio",
            onClick: () => storyStore.setMeta({ startNodeId: isStart ? null : selectedId }),
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-3 w-3" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            size: "icon",
            variant: "outline",
            className: "h-7 w-7",
            onClick: () => onDelete(selectedId),
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3 w-3" })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Título" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          value: data.title,
          onChange: (e) => update({ title: e.target.value }),
          className: "h-8"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Texto" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Textarea,
        {
          value: data.text,
          onChange: (e) => update({ text: e.target.value }),
          rows: 4
        }
      )
    ] }),
    data.kind === "situation" && /* @__PURE__ */ jsxRuntimeExports.jsx(SituationFields, { data, update }),
    data.kind === "combat" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Enemigo" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Select,
        {
          value: data.enemyId ?? "",
          onValueChange: (v) => update({ enemyId: v || null }),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "h-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Selecciona un enemigo" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
              enemies.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-2 py-1 text-xs text-muted-foreground", children: "Crea un enemigo en la pestaña Enemigos." }),
              enemies.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: e.id, children: [
                e.name,
                " (HP ",
                e.hp,
                ")"
              ] }, e.id))
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-[11px] text-muted-foreground", children: "Salidas fijas: Victoria · Derrota · Huida." })
    ] }),
    data.kind === "treasure" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-1 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Pool de objetos posibles" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "sm",
              variant: "outline",
              onClick: () => update({
                pool: [
                  ...data.pool,
                  { id: crypto.randomUUID(), itemId: null, quantity: 1 }
                ]
              }),
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3 w-3" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2", children: data.pool.map((entry, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-5 text-center text-xs text-muted-foreground", children: i + 1 }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Select,
            {
              value: entry.itemId ?? "",
              onValueChange: (v) => {
                const pool = data.pool.map(
                  (p) => p.id === entry.id ? { ...p, itemId: v || null } : p
                );
                update({ pool });
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "h-8 flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Objeto" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                  items.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-2 py-1 text-xs text-muted-foreground", children: "Crea un objeto en la pestaña Objetos." }),
                  items.map((it) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: it.id, children: it.name }, it.id))
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              type: "number",
              min: 1,
              value: entry.quantity,
              onChange: (e) => {
                const pool = data.pool.map(
                  (p) => p.id === entry.id ? { ...p, quantity: Number(e.target.value) } : p
                );
                update({ pool });
              },
              className: "h-8 w-14"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "icon",
              variant: "ghost",
              className: "h-7 w-7",
              disabled: data.pool.length <= 1,
              onClick: () => update({
                pool: data.pool.filter((p) => p.id !== entry.id)
              }),
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3 w-3" })
            }
          )
        ] }, entry.id)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground", children: "Al jugarse, se entregará un objeto aleatorio del pool. Una sola salida: Continuar." })
    ] }),
    data.kind === "end" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Tipo de final" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Select,
        {
          value: data.outcome,
          onValueChange: (v) => update({ outcome: v }),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "h-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "victory", children: "Victoria" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "defeat", children: "Derrota" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "neutral", children: "Neutro" })
            ] })
          ]
        }
      )
    ] }),
    data.kind === "event" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Frase / clave del evento" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          value: data.phrase,
          onChange: (e) => update({ phrase: e.target.value }),
          placeholder: "Ej. La contraseña del guardia",
          className: "h-8"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-[11px] text-muted-foreground", children: "Al pasar por este nodo el jugador aprende esta frase. Otros nodos podrán requerirla para ser accesibles." })
    ] }),
    data.kind !== "event" && /* @__PURE__ */ jsxRuntimeExports.jsx(GateField, { data, update })
  ] });
}
function GateField({
  data,
  update
}) {
  const { nodes } = useStory();
  const phrases = collectEventPhrases(nodes);
  const current = data.requiredEventPhrase ?? "__none__";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t pt-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Requiere evento (opcional)" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Select,
      {
        value: current,
        onValueChange: (v) => update({ requiredEventPhrase: v === "__none__" ? null : v }),
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "h-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Sin requisito" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "__none__", children: "Sin requisito" }),
            phrases.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-2 py-1 text-xs text-muted-foreground", children: "Crea un nodo Evento con una frase para usarlo aquí." }),
            phrases.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: p, children: p }, p))
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-[11px] text-muted-foreground", children: "Si se define, este nodo solo será accesible para jugadores que conozcan la frase." })
  ] });
}
function SituationFields({
  data,
  update
}) {
  const { items } = useStory();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Modo de resolución" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Select,
        {
          value: data.mode,
          onValueChange: (v) => {
            if (v === "roll") {
              update({
                mode: "roll",
                attribute: "fuerza",
                dc: 12
              });
            } else {
              update({
                mode: "choices",
                options: [{ id: crypto.randomUUID(), label: "Opción 1" }]
              });
            }
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "h-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "choices", children: "Opciones libres" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "roll", children: "Tirada (éxito/fallo)" })
            ] })
          ]
        }
      )
    ] }),
    data.mode === "roll" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Atributo" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: data.attribute,
            onValueChange: (v) => update({ attribute: v }),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "h-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: ATTRIBUTES.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: a.value, children: a.label }, a.value)) })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Dificultad (DC)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            type: "number",
            min: 5,
            max: 25,
            value: data.dc,
            onChange: (e) => update({ dc: Number(e.target.value) }),
            className: "h-8"
          }
        )
      ] })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-1 flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Opciones" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            size: "sm",
            variant: "outline",
            onClick: () => update({
              options: [
                ...data.options,
                { id: crypto.randomUUID(), label: `Opción ${data.options.length + 1}` }
              ]
            }),
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3 w-3" })
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-1", children: data.options.map((opt, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-5 text-center text-xs text-muted-foreground", children: i + 1 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            value: opt.label,
            onChange: (e) => {
              const options = data.options.map(
                (o) => o.id === opt.id ? { ...o, label: e.target.value } : o
              );
              update({ options });
            },
            className: "h-7 text-sm"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            size: "icon",
            variant: "ghost",
            className: "h-7 w-7",
            disabled: data.options.length <= 1,
            onClick: () => update({
              options: data.options.filter((o) => o.id !== opt.id)
            }),
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3 w-3" })
          }
        )
      ] }, opt.id)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-[11px] text-muted-foreground", children: "Cada opción crea una salida en el nodo. Al cambiarlas se reinician las conexiones de ese nodo." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Objeto utilizable (opcional)" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Select,
        {
          value: data.usableItemId ?? "__none__",
          onValueChange: (v) => update({ usableItemId: v === "__none__" ? null : v }),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "h-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Ninguno" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "__none__", children: "Ninguno" }),
              items.map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: i.id, children: i.name }, i.id))
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-[11px] text-muted-foreground", children: "Si el jugador lo tiene, podrá usarlo aquí (aplicará sus modificadores)." })
    ] })
  ] });
}
function rowToItem(r) {
  return {
    id: r.id,
    name: r.name,
    type: migrateItemType(r.type),
    description: r.description ?? "",
    modifiers: r.modifiers ?? {},
    hpModifier: r.hp_modifier ?? 0,
    consumable: r.consumable,
    image: r.image
  };
}
function rowToEnemy(r) {
  return {
    id: r.id,
    name: r.name,
    hp: r.hp,
    strength: r.strength,
    defense: r.defense,
    damage: r.damage,
    fleeDC: r.flee_dc,
    image: r.image
  };
}
async function fetchLibrary() {
  const [itemsRes, enemiesRes] = await Promise.all([
    supabase.from("items").select("*").order("created_at"),
    supabase.from("enemies").select("*").order("created_at")
  ]);
  if (itemsRes.error) throw itemsRes.error;
  if (enemiesRes.error) throw enemiesRes.error;
  return {
    items: itemsRes.data.map(rowToItem),
    enemies: enemiesRes.data.map(rowToEnemy)
  };
}
async function createItemRow(ownerId, type) {
  const { data, error } = await supabase.from("items").insert({ owner_id: ownerId, type, name: "Nuevo objeto", consumable: type === "potion" || type === "consumable" }).select("*").single();
  if (error) throw error;
  return rowToItem(data);
}
async function updateItemRow(id, patch) {
  const row = {};
  if (patch.name !== void 0) row.name = patch.name;
  if (patch.type !== void 0) row.type = patch.type;
  if (patch.description !== void 0) row.description = patch.description;
  if (patch.modifiers !== void 0) row.modifiers = patch.modifiers;
  if (patch.hpModifier !== void 0) row.hp_modifier = patch.hpModifier;
  if (patch.consumable !== void 0) row.consumable = patch.consumable;
  if (patch.image !== void 0) row.image = patch.image;
  const { error } = await supabase.from("items").update(row).eq("id", id);
  if (error) throw error;
}
async function deleteItemRow(id) {
  const { error } = await supabase.from("items").delete().eq("id", id);
  if (error) throw error;
}
async function createEnemyRow(ownerId) {
  const { data, error } = await supabase.from("enemies").insert({ owner_id: ownerId, name: "Nuevo enemigo" }).select("*").single();
  if (error) throw error;
  return rowToEnemy(data);
}
async function updateEnemyRow(id, patch) {
  const row = {};
  if (patch.name !== void 0) row.name = patch.name;
  if (patch.hp !== void 0) row.hp = patch.hp;
  if (patch.strength !== void 0) row.strength = patch.strength;
  if (patch.defense !== void 0) row.defense = patch.defense;
  if (patch.damage !== void 0) row.damage = patch.damage;
  if (patch.fleeDC !== void 0) row.flee_dc = patch.fleeDC;
  if (patch.image !== void 0) row.image = patch.image;
  const { error } = await supabase.from("enemies").update(row).eq("id", id);
  if (error) throw error;
}
async function deleteEnemyRow(id) {
  const { error } = await supabase.from("enemies").delete().eq("id", id);
  if (error) throw error;
}
async function fileToDownscaledDataUrl(file, maxSize) {
  const dataUrl = await new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = () => reject(r.error);
    r.readAsDataURL(file);
  });
  const img = await new Promise((resolve, reject) => {
    const i = new Image();
    i.onload = () => resolve(i);
    i.onerror = () => reject(new Error("invalid image"));
    i.src = dataUrl;
  });
  const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
  const w = Math.round(img.width * scale);
  const h = Math.round(img.height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(img, 0, 0, w, h);
  return canvas.toDataURL("image/jpeg", 0.82);
}
function ImageField({ value, onChange, maxSize = 320 }) {
  const inputRef = reactExports.useRef(null);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative h-14 w-14 shrink-0 overflow-hidden rounded-md border bg-muted/30", children: value ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: value, alt: "", className: "h-full w-full object-cover" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid h-full w-full place-items-center text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ImagePlus, { className: "h-4 w-4" }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          size: "sm",
          variant: "outline",
          className: "h-7",
          onClick: () => inputRef.current?.click(),
          children: value ? "Cambiar" : "Subir imagen"
        }
      ),
      value && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          variant: "ghost",
          className: "h-7",
          onClick: () => onChange(null),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3 w-3" }),
            " Quitar"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        ref: inputRef,
        type: "file",
        accept: "image/*",
        hidden: true,
        onChange: async (e) => {
          const f = e.target.files?.[0];
          e.target.value = "";
          if (!f) return;
          try {
            const url = await fileToDownscaledDataUrl(f, maxSize);
            onChange(url);
          } catch (err) {
            console.error(err);
          }
        }
      }
    )
  ] });
}
function EnemyManager() {
  const { enemies } = useStory();
  const { user } = useAuth();
  async function add() {
    if (!user) return;
    try {
      const e = await createEnemyRow(user.id);
      storyStore.addEnemyLocal(e);
    } catch (err) {
      console.error(err);
      toast.error("No se pudo crear el enemigo");
    }
  }
  async function patch(id, p) {
    storyStore.updateEnemyLocal(id, p);
    try {
      await updateEnemyRow(id, p);
    } catch (err) {
      console.error(err);
      toast.error("Error al guardar");
    }
  }
  async function remove(id) {
    storyStore.removeEnemyLocal(id);
    try {
      await deleteEnemyRow(id);
    } catch (err) {
      console.error(err);
      toast.error("Error al borrar");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3 p-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground", children: "Enemigos" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { size: "sm", variant: "outline", onClick: add, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3 w-3" }),
        " Añadir"
      ] })
    ] }),
    enemies.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "No hay enemigos todavía." }),
    enemies.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-md border bg-card p-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            value: e.name,
            onChange: (ev) => patch(e.id, { name: ev.target.value }),
            className: "h-7 text-sm"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "icon", variant: "ghost", onClick: () => remove(e.id), className: "h-7 w-7", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3 w-3" }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ImageField, { value: e.image, onChange: (image) => patch(e.id, { image }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-2", children: [
        ["hp", "HP"],
        ["strength", "Fuerza"],
        ["defense", "Defensa"],
        ["damage", "Daño"],
        ["fleeDC", "DC huida"]
      ].map(([k, lbl]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-[10px] text-muted-foreground", children: lbl }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            type: "number",
            value: e[k],
            onChange: (ev) => patch(e.id, { [k]: Number(ev.target.value) }),
            className: "h-7 text-sm"
          }
        )
      ] }, k)) })
    ] }, e.id))
  ] });
}
const Switch = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  Root$1,
  {
    className: cn(
      "peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input",
      className
    ),
    ...props,
    ref,
    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Thumb,
      {
        className: cn(
          "pointer-events-none block h-4 w-4 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0"
        )
      }
    )
  }
));
Switch.displayName = Root$1.displayName;
const Dialog = Root;
const DialogPortal = Portal;
const DialogOverlay = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  Overlay,
  {
    ref,
    className: cn(
      "fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className
    ),
    ...props
  }
));
DialogOverlay.displayName = Overlay.displayName;
const DialogContent = reactExports.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogPortal, { children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx(DialogOverlay, {}),
  /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Content$1,
    {
      ref,
      className: cn(
        "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg",
        className
      ),
      ...props,
      children: [
        children,
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Close, { className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sr-only", children: "Close" })
        ] })
      ]
    }
  )
] }));
DialogContent.displayName = Content$1.displayName;
const DialogHeader = ({ className, ...props }) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn("flex flex-col space-y-1.5 text-center sm:text-left", className), ...props });
DialogHeader.displayName = "DialogHeader";
const DialogFooter = ({ className, ...props }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  "div",
  {
    className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
    ...props
  }
);
DialogFooter.displayName = "DialogFooter";
const DialogTitle = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  Title,
  {
    ref,
    className: cn("text-lg font-semibold leading-none tracking-tight", className),
    ...props
  }
));
DialogTitle.displayName = Title.displayName;
const DialogDescription = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  Description,
  {
    ref,
    className: cn("text-sm text-muted-foreground", className),
    ...props
  }
));
DialogDescription.displayName = Description.displayName;
function itemStatsLine(it) {
  const parts = [];
  for (const a of ATTRIBUTES) {
    const v = it.modifiers[a.value];
    if (v) parts.push(`${a.label.slice(0, 3)} ${v > 0 ? "+" : ""}${v}`);
  }
  if (it.hpModifier) parts.push(`HP ${it.hpModifier > 0 ? "+" : ""}${it.hpModifier}`);
  return parts.join(" · ");
}
function ItemManager() {
  const { items } = useStory();
  const { user } = useAuth();
  const [editingId, setEditingId] = reactExports.useState(null);
  const editing = items.find((i) => i.id === editingId) ?? null;
  async function patch(id, p) {
    storyStore.updateItemLocal(id, p);
    try {
      await updateItemRow(id, p);
    } catch (err) {
      console.error(err);
      toast.error("Error al guardar");
    }
  }
  async function add(type) {
    if (!user) return;
    try {
      const it = await createItemRow(user.id, type);
      storyStore.addItemLocal(it);
      setEditingId(it.id);
    } catch (err) {
      console.error(err);
      toast.error("No se pudo crear el objeto");
    }
  }
  async function remove(id) {
    storyStore.removeItemLocal(id);
    try {
      await deleteItemRow(id);
    } catch (err) {
      console.error(err);
      toast.error("Error al borrar");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4 p-3", children: [
    ITEM_TYPES.map((cat) => {
      const list = items.filter((i) => i.type === cat.value);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground", children: [
            cat.label,
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-1 text-[10px] text-muted-foreground/70", children: [
              "(",
              list.length,
              ")"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              variant: "ghost",
              className: "h-6 px-2 text-xs",
              onClick: () => add(cat.value),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3 w-3" }),
                " Añadir"
              ]
            }
          )
        ] }),
        list.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground/70", children: "— vacío —" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-2", children: list.map((it) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col rounded-md border bg-card p-2 text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-1 aspect-square w-full overflow-hidden rounded bg-muted/40", children: it.image ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: it.image, alt: it.name, className: "h-full w-full object-cover" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid h-full w-full place-items-center text-[10px] text-muted-foreground", children: "sin imagen" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate font-medium", title: it.name, children: it.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-1 line-clamp-2 min-h-[1.5em] text-[10px] text-muted-foreground", children: itemStatsLine(it) || "—" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-auto flex gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                variant: "outline",
                className: "h-6 flex-1 px-2 text-[11px]",
                onClick: () => setEditingId(it.id),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "h-3 w-3" }),
                  " Editar"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                variant: "ghost",
                className: "h-6 px-2 text-[11px] text-destructive hover:text-destructive",
                onClick: () => remove(it.id),
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3 w-3" })
              }
            )
          ] })
        ] }, it.id)) })
      ] }, cat.value);
    }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: !!editing, onOpenChange: (o) => !o && setEditingId(null), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-md", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Editar objeto" }) }),
      editing && /* @__PURE__ */ jsxRuntimeExports.jsx(ItemEditForm, { item: editing, onPatch: patch }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogFooter, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", onClick: () => setEditingId(null), children: "Cerrar" }) })
    ] }) })
  ] });
}
function ItemEditForm({
  item: it,
  onPatch
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Nombre" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { value: it.name, onChange: (e) => onPatch(it.id, { name: e.target.value }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ImageField, { value: it.image, onChange: (image) => onPatch(it.id, { image }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Categoría" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: it.type,
            onValueChange: (v) => onPatch(it.id, { type: v }),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: ITEM_TYPES.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: t.value, children: t.label }, t.value)) })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "HP +/-" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            type: "number",
            value: it.hpModifier,
            onChange: (e) => onPatch(it.id, { hpModifier: Number(e.target.value) })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Descripción" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Textarea,
        {
          value: it.description,
          onChange: (e) => onPatch(it.id, { description: e.target.value }),
          rows: 3
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Modificadores de atributo" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-2", children: ATTRIBUTES.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-20 text-xs", children: a.label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            type: "number",
            value: it.modifiers[a.value] ?? 0,
            onChange: (e) => {
              const val = Number(e.target.value);
              const mods = { ...it.modifiers };
              if (val === 0) delete mods[a.value];
              else mods[a.value] = val;
              onPatch(it.id, { modifiers: mods });
            }
          }
        )
      ] }, a.value)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between rounded border bg-muted/30 px-2 py-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Consumible (se gasta al usar)" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Switch,
        {
          checked: it.consumable,
          onCheckedChange: (v) => onPatch(it.id, { consumable: v })
        }
      )
    ] })
  ] });
}
function StorySettings() {
  const { meta, items } = useStory();
  const inv = meta.initialInventory ?? [];
  const setInv = (next) => storyStore.setMeta({ initialInventory: next });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3 p-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground", children: "Ajustes de historia" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Título" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          value: meta.title,
          onChange: (e) => storyStore.setMeta({ title: e.target.value }),
          className: "h-8"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Vida inicial (HP)" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          type: "number",
          value: meta.initialHp,
          onChange: (e) => storyStore.setMeta({ initialHp: Number(e.target.value) }),
          className: "h-8"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-2", children: ATTRIBUTES.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: a.label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          type: "number",
          min: 1,
          max: 10,
          value: meta.initialAttributes[a.value],
          onChange: (e) => storyStore.setMeta({
            initialAttributes: {
              ...meta.initialAttributes,
              [a.value]: Number(e.target.value)
            }
          }),
          className: "h-8"
        }
      )
    ] }, a.value)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground", children: "Atributos 1-10. Modificador = atributo − 5. Tiradas: 1d20 + modificador vs DC." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-md border bg-muted/40 p-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2 flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold", children: "Inventario inicial" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            size: "sm",
            variant: "outline",
            disabled: items.length === 0,
            onClick: () => setInv([...inv, { itemId: items[0]?.id ?? "", quantity: 1 }]),
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3 w-3" })
          }
        )
      ] }),
      items.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground", children: "Crea objetos en la pestaña Objetos para poder añadirlos." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-1", children: inv.map((entry, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: entry.itemId,
            onValueChange: (v) => {
              const next = [...inv];
              next[idx] = { ...entry, itemId: v };
              setInv(next);
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "h-7 text-xs", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: items.map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: i.id, children: i.name }, i.id)) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            type: "number",
            min: 1,
            value: entry.quantity,
            onChange: (e) => {
              const next = [...inv];
              next[idx] = { ...entry, quantity: Number(e.target.value) };
              setInv(next);
            },
            className: "h-7 w-14 text-xs"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            size: "icon",
            variant: "ghost",
            className: "h-7 w-7",
            onClick: () => setInv(inv.filter((_, i) => i !== idx)),
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3 w-3" })
          }
        )
      ] }, idx)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-md border bg-muted/40 p-2 text-xs", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold", children: "Nodo de inicio" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground", children: meta.startNodeId !== null ? `#${meta.startNodeId}` : "Sin definir" })
    ] })
  ] });
}
function nodeHtml(id, data, isStart) {
  const kindLabel = data.kind === "situation" ? "Situación" : data.kind === "combat" ? "Combate" : data.kind === "treasure" ? "Tesoro" : data.kind === "event" ? "Evento" : "Fin";
  const labels = outputLabels(data);
  const outsHtml = labels.map(
    (l, i) => `<div class="story-node-out"><span class="story-node-out-dot"></span><span>${escapeHtml(l)}</span><span class="story-node-out-idx">#${i + 1}</span></div>`
  ).join("");
  return `
    <div class="story-node story-node-${data.kind}${isStart ? " story-node-start" : ""}" data-node-id="${id}">
      <div class="story-node-head">
        <span class="story-node-kind">${kindLabel}</span>
        ${isStart ? '<span class="story-node-badge">INICIO</span>' : ""}
      </div>
      <div class="story-node-title">${escapeHtml(data.title || "(sin título)")}</div>
      ${outsHtml ? `<div class="story-node-outs">${outsHtml}</div>` : '<div class="story-node-outs"><div class="story-node-out story-node-out-empty">— sin salida —</div></div>'}
    </div>
  `;
}
function escapeHtml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function StoryEditor({ storyId, onPublishToggle, isPublished }) {
  const containerRef = reactExports.useRef(null);
  const editorRef = reactExports.useRef(null);
  const [mounted, setMounted] = reactExports.useState(false);
  const [selectedId, setSelectedId] = reactExports.useState(null);
  const [tab, setTab] = reactExports.useState("palette");
  const story = useStory();
  const storyRef = reactExports.useRef(story);
  storyRef.current = story;
  reactExports.useEffect(() => {
    setMounted(true);
  }, []);
  reactExports.useEffect(() => {
    if (!mounted || !containerRef.current) return;
    let cancelled = false;
    let editor = null;
    (async () => {
      const mod = await import("../_libs/drawflow.mjs").then(function(n) {
        return n.d;
      });
      await Promise.resolve({});
      if (cancelled || !containerRef.current) return;
      const DrawflowCtor = mod.default;
      editor = new DrawflowCtor(containerRef.current);
      editor.reroute = true;
      editor.curvature = 0.5;
      editor.start();
      editorRef.current = editor;
      const saved = storyRef.current.drawflow;
      if (saved) {
        try {
          editor.import(saved);
        } catch (err) {
          console.error("Failed to import drawflow", err);
        }
      }
      const saveExport = () => {
        if (!editorRef.current) return;
        storyStore.setDrawflow(editorRef.current.export());
      };
      editor.on("nodeSelected", (id) => setSelectedId(Number(id)));
      editor.on("nodeUnselected", () => setSelectedId(null));
      editor.on("nodeRemoved", (id) => {
        storyStore.removeNode(String(id));
        setSelectedId(null);
        saveExport();
      });
      editor.on("nodeMoved", saveExport);
      editor.on("connectionCreated", saveExport);
      editor.on("connectionRemoved", saveExport);
    })();
    return () => {
      cancelled = true;
      editorRef.current = null;
    };
  }, [mounted]);
  reactExports.useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;
    const startId = story.meta.startNodeId;
    Object.entries(story.nodes).forEach(([id, data]) => {
      try {
        const nodeInfo = editor.getNodeFromId(id);
        if (!nodeInfo) return;
        const desired = outputsFor(data);
        const current = Object.keys(nodeInfo.outputs ?? {}).length;
        if (desired > current) {
          for (let i = 0; i < desired - current; i++) editor.addNodeOutput(id);
        } else if (desired < current) {
          for (let i = current; i > desired; i--) editor.removeNodeOutput(id, `output_${i}`);
        }
        const el = document.getElementById(`node-${id}`);
        const content = el?.querySelector(".drawflow_content_node");
        if (content) {
          content.innerHTML = nodeHtml(id, data, startId === Number(id));
        }
      } catch (err) {
        console.error("update node failed", id, err);
      }
    });
  }, [story.nodes, story.meta.startNodeId]);
  function onCanvasDragOver(e) {
    if (e.dataTransfer.types.includes("application/x-node-kind")) {
      e.preventDefault();
      e.dataTransfer.dropEffect = "move";
    }
  }
  function onCanvasDrop(e) {
    const kind = e.dataTransfer.getData("application/x-node-kind");
    if (!kind || !editorRef.current || !containerRef.current) return;
    e.preventDefault();
    const rect = containerRef.current.getBoundingClientRect();
    const editor = editorRef.current;
    const zoom = editor.zoom ?? 1;
    const x = (e.clientX - rect.left - (editor.canvas_x ?? 0)) / zoom;
    const y = (e.clientY - rect.top - (editor.canvas_y ?? 0)) / zoom;
    const data = defaultDataFor(kind);
    const outs = outputsFor(data);
    const id = editorRef.current.addNode(
      kind,
      1,
      outs,
      x,
      y,
      `story-node-wrapper story-node-wrapper-${kind}`,
      {},
      nodeHtml("new", data, false)
    );
    storyStore.setNode(String(id), data);
    const el = document.getElementById(`node-${id}`);
    const content = el?.querySelector(".drawflow_content_node");
    if (content) content.innerHTML = nodeHtml(id, data, false);
    storyStore.setDrawflow(editorRef.current.export());
  }
  function deleteNode(id) {
    editorRef.current?.removeNodeId(`node-${id}`);
  }
  function exportJson() {
    const data = storyStore.exportJson();
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${story.meta.title || "story"}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }
  function importJson(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        storyStore.replaceAll(parsed);
        if (editorRef.current && parsed.drawflow) {
          editorRef.current.clear();
          editorRef.current.import(parsed.drawflow);
        }
        toast.success("Historia importada");
      } catch (err) {
        console.error(err);
        toast.error("JSON inválido");
      }
    };
    reader.readAsText(file);
  }
  function openPlayMode() {
    window.open(`/play/${storyId}`, "_blank", "noopener,noreferrer");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-screen w-full flex-col bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "flex items-center justify-between border-b bg-card px-4 py-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-base font-semibold", children: story.meta.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
          Object.keys(story.nodes).length,
          " nodos"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        onPublishToggle && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            size: "sm",
            variant: isPublished ? "secondary" : "default",
            onClick: () => onPublishToggle(!isPublished),
            children: isPublished ? "Despublicar" : "Publicar"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { size: "sm", onClick: openPlayMode, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "h-3 w-3" }),
          " Probar"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { size: "sm", variant: "outline", onClick: exportJson, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3 w-3" }),
          " Exportar"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "file",
              accept: "application/json",
              hidden: true,
              onChange: (e) => {
                const f = e.target.files?.[0];
                if (f) importJson(f);
                e.target.value = "";
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", variant: "outline", asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "h-3 w-3" }),
            " Importar"
          ] }) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-1 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "m-2 flex w-72 flex-col overflow-hidden rounded-lg p-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { value: tab, onValueChange: setTab, className: "flex flex-1 flex-col", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "m-2 grid grid-cols-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "palette", children: "Nodos" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "enemies", children: "Enemigos" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "items", children: "Objetos" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "settings", children: "Ajustes" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(ScrollArea, { className: "flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "palette", className: "m-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(NodePalette, {}) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "enemies", className: "m-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(EnemyManager, {}) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "items", className: "m-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ItemManager, {}) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "settings", className: "m-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StorySettings, {}) })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative my-2 flex-1 overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            ref: containerRef,
            className: "story-canvas h-full w-full rounded-lg border bg-muted/30",
            onDragOver: onCanvasDragOver,
            onDrop: onCanvasDrop
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-4 right-4 flex gap-1 rounded-md border bg-card p-1 shadow", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "icon", variant: "ghost", className: "h-7 w-7", onClick: () => editorRef.current?.zoom_in(), children: /* @__PURE__ */ jsxRuntimeExports.jsx(ZoomIn, { className: "h-3 w-3" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "icon", variant: "ghost", className: "h-7 w-7", onClick: () => editorRef.current?.zoom_out(), children: /* @__PURE__ */ jsxRuntimeExports.jsx(ZoomOut, { className: "h-3 w-3" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "icon", variant: "ghost", className: "h-7 w-7", onClick: () => editorRef.current?.zoom_reset(), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Maximize, { className: "h-3 w-3" }) })
        ] }),
        Object.keys(story.nodes).length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute inset-0 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg border-2 border-dashed border-muted-foreground/30 bg-card/60 px-6 py-4 text-sm text-muted-foreground", children: "Arrastra un nodo desde la paleta de la izquierda" }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "inspector-panel m-2 flex w-[26rem] flex-col overflow-hidden rounded-lg p-0 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-b px-3 py-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground", children: "Inspector" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollArea, { className: "flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(NodeInspector, { selectedId, onDelete: deleteNode }) })
      ] })
    ] })
  ] });
}
function EditorPage() {
  const {
    storyId
  } = useParams({
    from: "/_authenticated/admin/$storyId"
  });
  const navigate = useNavigate();
  const [loaded, setLoaded] = reactExports.useState(false);
  const [isPublished, setIsPublished] = reactExports.useState(false);
  const saveTimerRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    let cancelled = false;
    storyStore.reset();
    setLoaded(false);
    (async () => {
      try {
        const [story, lib] = await Promise.all([getStory(storyId), fetchLibrary()]);
        if (cancelled) return;
        storyStore.hydrate({
          storyId: story.id,
          meta: story.meta,
          nodes: story.nodes ?? {},
          drawflow: story.drawflow,
          items: lib.items,
          enemies: lib.enemies
        });
        setIsPublished(story.is_published);
        setLoaded(true);
        setPersistCallback((next) => {
          if (next.currentStoryId !== storyId) return;
          if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
          saveTimerRef.current = setTimeout(() => {
            updateStory(storyId, {
              title: next.meta.title,
              meta: next.meta,
              nodes: next.nodes,
              drawflow: next.drawflow
            }).catch((e) => {
              console.error(e);
              toast.error("Error al guardar en la nube");
            });
          }, 600);
        });
      } catch (e) {
        console.error(e);
        toast.error("No se pudo cargar la historia");
        navigate({
          to: "/admin"
        });
      }
    })();
    return () => {
      cancelled = true;
      setPersistCallback(null);
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    };
  }, [storyId, navigate]);
  async function togglePublish(next) {
    try {
      if (next) {
        const s = storyStore.get();
        const itemIds = /* @__PURE__ */ new Set();
        const enemyIds = /* @__PURE__ */ new Set();
        for (const n of Object.values(s.nodes)) {
          if (n.kind === "combat" && n.enemyId) enemyIds.add(n.enemyId);
          if (n.kind === "treasure") {
            for (const p of n.pool) if (p.itemId) itemIds.add(p.itemId);
          }
          if (n.kind === "situation" && n.usableItemId) itemIds.add(n.usableItemId);
        }
        for (const e of s.meta.initialInventory) itemIds.add(e.itemId);
        const snapshot = {
          items: s.items.filter((i) => itemIds.has(i.id)),
          enemies: s.enemies.filter((e) => enemyIds.has(e.id))
        };
        await publishStory(storyId, snapshot);
        toast.success("Historia publicada");
      } else {
        await unpublishStory(storyId);
        toast.success("Historia despublicada");
      }
      setIsPublished(next);
    } catch (e) {
      console.error(e);
      toast.error("Error al publicar");
    }
  }
  if (!loaded) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-8 text-muted-foreground", children: "Cargando aventura…" });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(StoryEditor, { storyId, isPublished, onPublishToggle: togglePublish }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Toaster, { richColors: true, position: "bottom-right" })
  ] });
}
export {
  EditorPage as component
};
