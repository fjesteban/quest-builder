import { useSyncExternalStore } from "react";
import {
  DEFAULT_META,
  type Enemy,
  type Item,
  type NodeData,
  type StoryFile,
  type StoryMeta,
} from "./story-types";

interface StoryState {
  currentStoryId: string | null;
  meta: StoryMeta;
  enemies: Enemy[];
  items: Item[];
  nodes: Record<string, NodeData>;
  drawflow: unknown;
}

const empty: StoryState = {
  currentStoryId: null,
  meta: DEFAULT_META,
  enemies: [],
  items: [],
  nodes: {},
  drawflow: null,
};

const listeners = new Set<() => void>();
let state: StoryState = empty;

function emit() {
  listeners.forEach((l) => l());
}

/** Called by remote-sync hooks; the store does NOT persist on its own. */
type PersistFn = (next: StoryState) => void;
let persistCb: PersistFn | null = null;
export function setPersistCallback(cb: PersistFn | null) {
  persistCb = cb;
}

function notify() {
  emit();
  if (persistCb) persistCb(state);
}

export const storyStore = {
  subscribe(cb: () => void) {
    listeners.add(cb);
    return () => listeners.delete(cb);
  },
  get(): StoryState {
    return state;
  },
  reset() {
    state = empty;
    emit();
  },
  hydrate(opts: {
    storyId: string;
    meta: StoryMeta;
    nodes: Record<string, NodeData>;
    drawflow: unknown;
    items: Item[];
    enemies: Enemy[];
  }) {
    state = {
      currentStoryId: opts.storyId,
      meta: { ...DEFAULT_META, ...opts.meta },
      nodes: opts.nodes ?? {},
      drawflow: opts.drawflow ?? null,
      items: opts.items ?? [],
      enemies: opts.enemies ?? [],
    };
    emit();
  },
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
    notify();
  },
  // Local cache mutators for the library (Supabase writes are handled by the caller)
  addItemLocal(item: Item) {
    state = { ...state, items: [...state.items, item] };
    emit();
  },
  updateItemLocal(id: string, patch: Partial<Item>) {
    state = {
      ...state,
      items: state.items.map((i) => (i.id === id ? { ...i, ...patch } : i)),
    };
    emit();
  },
  removeItemLocal(id: string) {
    state = { ...state, items: state.items.filter((i) => i.id !== id) };
    emit();
  },
  addEnemyLocal(enemy: Enemy) {
    state = { ...state, enemies: [...state.enemies, enemy] };
    emit();
  },
  updateEnemyLocal(id: string, patch: Partial<Enemy>) {
    state = {
      ...state,
      enemies: state.enemies.map((e) => (e.id === id ? { ...e, ...patch } : e)),
    };
    emit();
  },
  removeEnemyLocal(id: string) {
    state = { ...state, enemies: state.enemies.filter((e) => e.id !== id) };
    emit();
  },
  replaceAll(file: StoryFile) {
    state = {
      ...state,
      meta: { ...DEFAULT_META, ...file.meta },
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
    () => empty,
  );
}
