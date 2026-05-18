import { supabase } from "@/integrations/supabase/client";
import {
  migrateItemType,
  type Attribute,
  type Enemy,
  type Item,
  type ItemType,
} from "./story-types";

interface ItemRow {
  id: string;
  owner_id: string;
  name: string;
  type: string;
  description: string;
  modifiers: Record<string, number> | null;
  hp_modifier: number;
  consumable: boolean;
  image: string | null;
}

interface EnemyRow {
  id: string;
  owner_id: string;
  name: string;
  hp: number;
  strength: number;
  defense: number;
  damage: number;
  flee_dc: number;
  image: string | null;
}

function rowToItem(r: ItemRow): Item {
  return {
    id: r.id,
    name: r.name,
    type: migrateItemType(r.type),
    description: r.description ?? "",
    modifiers: (r.modifiers ?? {}) as Partial<Record<Attribute, number>>,
    hpModifier: r.hp_modifier ?? 0,
    consumable: r.consumable,
    image: r.image,
  };
}

function rowToEnemy(r: EnemyRow): Enemy {
  return {
    id: r.id,
    name: r.name,
    hp: r.hp,
    strength: r.strength,
    defense: r.defense,
    damage: r.damage,
    fleeDC: r.flee_dc,
    image: r.image,
  };
}

export async function fetchLibrary(): Promise<{ items: Item[]; enemies: Enemy[] }> {
  const [itemsRes, enemiesRes] = await Promise.all([
    supabase.from("items").select("*").order("created_at"),
    supabase.from("enemies").select("*").order("created_at"),
  ]);
  if (itemsRes.error) throw itemsRes.error;
  if (enemiesRes.error) throw enemiesRes.error;
  return {
    items: (itemsRes.data as ItemRow[]).map(rowToItem),
    enemies: (enemiesRes.data as EnemyRow[]).map(rowToEnemy),
  };
}

export async function createItemRow(ownerId: string, type: ItemType): Promise<Item> {
  const { data, error } = await supabase
    .from("items")
    .insert({ owner_id: ownerId, type, name: "Nuevo objeto", consumable: type === "potion" || type === "consumable" })
    .select("*")
    .single();
  if (error) throw error;
  return rowToItem(data as ItemRow);
}

export async function updateItemRow(id: string, patch: Partial<Item>) {
  const row: Record<string, unknown> = {};
  if (patch.name !== undefined) row.name = patch.name;
  if (patch.type !== undefined) row.type = patch.type;
  if (patch.description !== undefined) row.description = patch.description;
  if (patch.modifiers !== undefined) row.modifiers = patch.modifiers;
  if (patch.hpModifier !== undefined) row.hp_modifier = patch.hpModifier;
  if (patch.consumable !== undefined) row.consumable = patch.consumable;
  if (patch.image !== undefined) row.image = patch.image;
  const { error } = await supabase.from("items").update(row as never).eq("id", id);
  if (error) throw error;
}

export async function deleteItemRow(id: string) {
  const { error } = await supabase.from("items").delete().eq("id", id);
  if (error) throw error;
}

export async function createEnemyRow(ownerId: string): Promise<Enemy> {
  const { data, error } = await supabase
    .from("enemies")
    .insert({ owner_id: ownerId, name: "Nuevo enemigo" })
    .select("*")
    .single();
  if (error) throw error;
  return rowToEnemy(data as EnemyRow);
}

export async function updateEnemyRow(id: string, patch: Partial<Enemy>) {
  const row: Record<string, unknown> = {};
  if (patch.name !== undefined) row.name = patch.name;
  if (patch.hp !== undefined) row.hp = patch.hp;
  if (patch.strength !== undefined) row.strength = patch.strength;
  if (patch.defense !== undefined) row.defense = patch.defense;
  if (patch.damage !== undefined) row.damage = patch.damage;
  if (patch.fleeDC !== undefined) row.flee_dc = patch.fleeDC;
  if (patch.image !== undefined) row.image = patch.image;
  const { error } = await supabase.from("enemies").update(row as never).eq("id", id);
  if (error) throw error;
}

export async function deleteEnemyRow(id: string) {
  const { error } = await supabase.from("enemies").delete().eq("id", id);
  if (error) throw error;
}
