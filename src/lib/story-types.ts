export type Attribute = "fuerza" | "agilidad" | "carisma" | "inteligencia";

export const ATTRIBUTES: { value: Attribute; label: string }[] = [
  { value: "fuerza", label: "Fuerza" },
  { value: "agilidad", label: "Agilidad" },
  { value: "carisma", label: "Carisma" },
  { value: "inteligencia", label: "Inteligencia" },
];

export type NodeKind = "situation" | "combat" | "end";

export interface Enemy {
  id: string;
  name: string;
  hp: number;
  strength: number;
  defense: number;
  damage: number;
  fleeDC: number;
}

export interface SituationOption {
  id: string;
  label: string;
}

export type SituationData =
  | {
      kind: "situation";
      title: string;
      text: string;
      image?: string;
      mode: "choices";
      options: SituationOption[];
    }
  | {
      kind: "situation";
      title: string;
      text: string;
      image?: string;
      mode: "roll";
      attribute: Attribute;
      dc: number;
    };

export interface CombatData {
  kind: "combat";
  title: string;
  text: string;
  enemyId: string | null;
}

export interface EndData {
  kind: "end";
  title: string;
  text: string;
  outcome: "victory" | "defeat" | "neutral";
}

export type NodeData = SituationData | CombatData | EndData;

export interface StoryMeta {
  title: string;
  initialHp: number;
  initialAttributes: Record<Attribute, number>;
  startNodeId: number | null;
}

export interface StoryFile {
  version: 1;
  meta: StoryMeta;
  enemies: Enemy[];
  nodes: Record<string, NodeData>;
  drawflow: unknown;
}

export const STORAGE_KEY = "story:current";

export const DEFAULT_META: StoryMeta = {
  title: "Mi aventura",
  initialHp: 20,
  initialAttributes: { fuerza: 5, agilidad: 5, carisma: 5, inteligencia: 5 },
  startNodeId: null,
};

export function defaultDataFor(kind: NodeKind): NodeData {
  if (kind === "situation") {
    return {
      kind: "situation",
      title: "Nueva situación",
      text: "",
      mode: "choices",
      options: [{ id: crypto.randomUUID(), label: "Opción 1" }],
    };
  }
  if (kind === "combat") {
    return { kind: "combat", title: "Combate", text: "", enemyId: null };
  }
  return { kind: "end", title: "Fin", text: "", outcome: "neutral" };
}

export function outputsFor(data: NodeData): number {
  if (data.kind === "end") return 0;
  if (data.kind === "combat") return 3;
  return data.mode === "roll" ? 2 : data.options.length;
}

export function outputLabels(data: NodeData): string[] {
  if (data.kind === "end") return [];
  if (data.kind === "combat") return ["Victoria", "Derrota", "Huida"];
  if (data.mode === "roll") return ["Éxito", "Fallo"];
  return data.options.map((o) => o.label || "Opción");
}
