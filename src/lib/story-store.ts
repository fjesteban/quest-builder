import { useSyncExternalStore } from "react";
import {
  DEFAULT_META,
  STORAGE_KEY,
  type Enemy,
  type NodeData,
  type StoryFile,
  type StoryMeta,
} from "./story-types";

interface StoryState {
  meta: StoryMeta;
  enemies: Enemy[];
  nodes: Record<string, NodeData>;
  drawflow: unknown;
}

const listeners = new Set<() => void>();

let state: StoryState = load();

function load(): StoryState {
  if (typeof window === "undefined") {
    return { meta: DEFAULT_META, enemies: [], nodes: {}, drawflow: null };
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { meta: DEFAULT_META, enemies: [], nodes: {}, drawflow: null };
    const parsed = JSON.parse(raw) as StoryFile;
    return {
      meta: { ...DEFAULT_META, ...parsed.meta },
      enemies: parsed.enemies ?? [],
      nodes: parsed.nodes ?? {},
      drawflow: parsed.drawflow ?? null,
    };
  } catch {
    return { meta: DEFAULT_META, enemies: [], nodes: {}, drawflow: null };
  }
}

let saveTimer: ReturnType<typeof setTimeout> | null = null;
function persist() {
  if (typeof window === "undefined") return;
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    const file: StoryFile = {
      version: 1,
      meta: state.meta,
      enemies: state.enemies,
      nodes: state.nodes,
      drawflow: state.drawflow,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(file));
  }, 250);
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
  replaceAll(file: StoryFile) {
    state = {
      meta: { ...DEFAULT_META, ...file.meta },
      enemies: file.enemies ?? [],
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
