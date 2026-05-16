export type Attribute = "fuerza" | "agilidad" | "carisma" | "inteligencia";

export const ATTRIBUTES: { value: Attribute; label: string }[] = [
  { value: "fuerza", label: "Fuerza" },
  { value: "agilidad", label: "Agilidad" },
  { value: "carisma", label: "Carisma" },
  { value: "inteligencia", label: "Inteligencia" },
];

export type NodeKind = "situation" | "combat" | "end" | "treasure" | "event";

export type ItemType =
  | "weapon1h"
  | "weapon2h"
  | "shield"
  | "helmet"
  | "chest"
  | "bracers"
  | "greaves"
  | "boots"
  | "cape"
  | "potion"
  | "consumable"
  | "misc";

export const ITEM_TYPES: { value: ItemType; label: string }[] = [
  { value: "weapon1h", label: "Arma una mano" },
  { value: "weapon2h", label: "Arma dos manos" },
  { value: "shield", label: "Escudo" },
  { value: "helmet", label: "Casco" },
  { value: "chest", label: "Pechera" },
  { value: "bracers", label: "Brazales" },
  { value: "greaves", label: "Grebas" },
  { value: "boots", label: "Botas" },
  { value: "cape", label: "Capa" },
  { value: "potion", label: "Poción" },
  { value: "consumable", label: "Consumible" },
  { value: "misc", label: "Objeto" },
];

/** Migra tipos antiguos a las nuevas categorías. */
export function migrateItemType(t: string): ItemType {
  if (t === "weapon") return "weapon1h";
  if (t === "armor") return "chest";
  const valid = ITEM_TYPES.some((x) => x.value === t);
  return (valid ? t : "misc") as ItemType;
}

export interface Item {
  id: string;
  name: string;
  type: ItemType;
  description: string;
  /** Modificadores que aplica al atributo del personaje cuando está equipado/usado. */
  modifiers: Partial<Record<Attribute, number>>;
  /** Modificador de vida máxima / curación (positivo cura, negativo daña). */
  hpModifier: number;
  /** Si es consumible se elimina del inventario al usarse. */
  consumable: boolean;
  /** Imagen descriptiva (data URL). */
  image?: string | null;
}

export interface Enemy {
  id: string;
  name: string;
  hp: number;
  strength: number;
  defense: number;
  damage: number;
  fleeDC: number;
  /** Imagen descriptiva (data URL). */
  image?: string | null;
}

export interface SituationOption {
  id: string;
  label: string;
}

/** Campos comunes a todos los nodos que pueden ser bloqueados por un evento. */
interface GatedNode {
  /** Si está definido, el nodo solo será accesible si el jugador conoce ese evento. */
  requiredEventPhrase?: string | null;
}

export type SituationData =
  | ({
      kind: "situation";
      title: string;
      text: string;
      image?: string;
      mode: "choices";
      options: SituationOption[];
      /** Item opcional que el jugador puede usar en esta situación. */
      usableItemId?: string | null;
    } & GatedNode)
  | ({
      kind: "situation";
      title: string;
      text: string;
      image?: string;
      mode: "roll";
      attribute: Attribute;
      dc: number;
      usableItemId?: string | null;
    } & GatedNode);

export interface CombatData extends GatedNode {
  kind: "combat";
  title: string;
  text: string;
  enemyId: string | null;
}

export interface EndData extends GatedNode {
  kind: "end";
  title: string;
  text: string;
  outcome: "victory" | "defeat" | "neutral";
}

export interface TreasurePoolEntry {
  id: string;
  itemId: string | null;
  quantity: number;
}

export interface TreasureData extends GatedNode {
  kind: "treasure";
  title: string;
  text: string;
  /** Conjunto de objetos posibles. Al jugarse, se entregará uno aleatorio del pool. */
  pool: TreasurePoolEntry[];
}

export interface EventData {
  kind: "event";
  title: string;
  text: string;
  /** Frase/clave que el jugador obtiene al pasar por este nodo. Permite acceder a nodos gated. */
  phrase: string;
}

export type NodeData =
  | SituationData
  | CombatData
  | EndData
  | TreasureData
  | EventData;

export interface StoryMeta {
  title: string;
  initialHp: number;
  initialAttributes: Record<Attribute, number>;
  /** Objetos con los que arranca el jugador. */
  initialInventory: { itemId: string; quantity: number }[];
  startNodeId: number | null;
}

export interface StoryFile {
  version: 1;
  meta: StoryMeta;
  enemies: Enemy[];
  items: Item[];
  nodes: Record<string, NodeData>;
  drawflow: unknown;
}

export const STORAGE_KEY = "story:current";

export const DEFAULT_META: StoryMeta = {
  title: "Mi aventura",
  initialHp: 20,
  initialAttributes: { fuerza: 5, agilidad: 5, carisma: 5, inteligencia: 5 },
  initialInventory: [],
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
      usableItemId: null,
    };
  }
  if (kind === "combat") {
    return { kind: "combat", title: "Combate", text: "", enemyId: null };
  }
  if (kind === "treasure") {
    return {
      kind: "treasure",
      title: "Tesoro",
      text: "",
      pool: [{ id: crypto.randomUUID(), itemId: null, quantity: 1 }],
    };
  }
  if (kind === "event") {
    return { kind: "event", title: "Evento", text: "", phrase: "" };
  }
  return { kind: "end", title: "Fin", text: "", outcome: "neutral" };
}

export function outputsFor(data: NodeData): number {
  if (data.kind === "end") return 0;
  if (data.kind === "combat") return 3;
  if (data.kind === "treasure") return 1;
  if (data.kind === "event") return 1;
  return data.mode === "roll" ? 2 : data.options.length;
}

export function outputLabels(data: NodeData): string[] {
  if (data.kind === "end") return [];
  if (data.kind === "combat") return ["Victoria", "Derrota", "Huida"];
  if (data.kind === "treasure") return ["Continuar"];
  if (data.kind === "event") return ["Continuar"];
  if (data.mode === "roll") return ["Éxito", "Fallo"];
  return data.options.map((o) => o.label || "Opción");
}

/** Recolecta todas las frases-evento únicas definidas en la historia. */
export function collectEventPhrases(nodes: Record<string, NodeData>): string[] {
  const set = new Set<string>();
  for (const n of Object.values(nodes)) {
    if (n.kind === "event" && n.phrase.trim()) set.add(n.phrase.trim());
  }
  return Array.from(set).sort();
}
