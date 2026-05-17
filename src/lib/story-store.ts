import { useSyncExternalStore } from "react";
import {
  DEFAULT_META,
  STORAGE_KEY,
  migrateItemType,
  type Enemy,
  type Item,
  type NodeData,
  type StoryFile,
  type StoryMeta,
} from "./story-types";

interface StoryState {
  meta: StoryMeta;
  enemies: Enemy[];
  items: Item[];
  nodes: Record<string, NodeData>;
  drawflow: unknown;
}

const listeners = new Set<() => void>();

let state: StoryState = load();

function load(): StoryState {
  const empty: StoryState = { meta: DEFAULT_META, enemies: [], items: [], nodes: {}, drawflow: null };
  if (typeof window === "undefined") return empty;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as StoryFile;
    const nodes: Record<string, NodeData> = {};
    for (const [id, n] of Object.entries(parsed.nodes ?? {})) {
      if (n && (n as NodeData).kind === "treasure") {
        const legacy = n as unknown as { itemId?: string | null; quantity?: number; pool?: unknown };
        if (!Array.isArray(legacy.pool)) {
          nodes[id] = {
            kind: "treasure",
            title: (n as NodeData).title,
            text: (n as NodeData).text,
            pool: [
              {
                id: crypto.randomUUID(),
                itemId: legacy.itemId ?? null,
                quantity: legacy.quantity ?? 1,
              },
            ],
          };
          continue;
        }
      }
      nodes[id] = n as NodeData;
    }
    return {
      meta: { ...DEFAULT_META, ...parsed.meta },
      enemies: parsed.enemies ?? [],
      items: (parsed.items ?? []).map((i) => ({ ...i, type: migrateItemType(i.type as string) })),
      nodes,
      drawflow: parsed.drawflow ?? null,
    };
  } catch {
    return empty;
  }
}

let saveTimer: ReturnType<typeof setTimeout> | null = null;
function writeNow() {
  if (typeof window === "undefined") return;
  const file: StoryFile = {
    version: 1,
    meta: state.meta,
    enemies: state.enemies,
    items: state.items,
    nodes: state.nodes,
    drawflow: state.drawflow,
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(file));
}
function persist() {
  if (typeof window === "undefined") return;
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    saveTimer = null;
    writeNow();
  }, 250);
}
function flush() {
  if (saveTimer) {
    clearTimeout(saveTimer);
    saveTimer = null;
  }
  writeNow();
}

function notify() {
  listeners.forEach((l) => l());
  persist();
}

export const storyStore = {
  subscribe(cb: () => void) {
    listeners.add(cb);
    return () => listeners.delete(cb);
  },
  get(): StoryState {
    return state;
  },
  flush,
  setMeta(patch: Partial<StoryMeta>) {
    state = { ...state, meta: { ...state.meta, ...patch } };
    notify();
  },
  setNode(id: string, data: NodeData) {
    state = { ...state, nodes: { ...state.nodes, [id]: data } };
    notify();
  },
  removeNode(id: string) {
    const { [id]: _drop, ...rest } = state.nodes;
    void _drop;
    state = { ...state, nodes: rest };
    if (state.meta.startNodeId === Number(id)) {
      state = { ...state, meta: { ...state.meta, startNodeId: null } };
    }
    notify();
  },
  setDrawflow(data: unknown) {
    state = { ...state, drawflow: data };
    persist();
  },
  addEnemy(enemy: Enemy) {
    state = { ...state, enemies: [...state.enemies, enemy] };
    notify();
  },
  updateEnemy(id: string, patch: Partial<Enemy>) {
    state = {
      ...state,
      enemies: state.enemies.map((e) => (e.id === id ? { ...e, ...patch } : e)),
    };
    notify();
  },
  removeEnemy(id: string) {
    state = { ...state, enemies: state.enemies.filter((e) => e.id !== id) };
    notify();
  },
  addItem(item: Item) {
    state = { ...state, items: [...state.items, item] };
    notify();
  },
  updateItem(id: string, patch: Partial<Item>) {
    state = {
      ...state,
      items: state.items.map((i) => (i.id === id ? { ...i, ...patch } : i)),
    };
    notify();
  },
  removeItem(id: string) {
    state = { ...state, items: state.items.filter((i) => i.id !== id) };
    notify();
  },
  replaceAll(file: StoryFile) {
    state = {
      meta: { ...DEFAULT_META, ...file.meta },
      enemies: file.enemies ?? [],
      items: file.items ?? [],
      nodes: file.nodes ?? {},
      drawflow: file.drawflow ?? null,
    };
    notify();
  },
  exportJson(): string {
    const file: StoryFile = {
      version: 1,
      meta: state.meta,
      enemies: state.enemies,
      items: state.items,
      nodes: state.nodes,
      drawflow: state.drawflow,
    };
    return JSON.stringify(file, null, 2);
  },
};

export function useStory() {
  return useSyncExternalStore(
    storyStore.subscribe,
    storyStore.get,
    storyStore.get,
  );
}
