import { s as supabase } from "./client-xzEJ2XIj.mjs";
const ATTRIBUTES = [
  { value: "fuerza", label: "Fuerza" },
  { value: "agilidad", label: "Agilidad" },
  { value: "carisma", label: "Carisma" },
  { value: "inteligencia", label: "Inteligencia" }
];
const ITEM_TYPES = [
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
  { value: "misc", label: "Objeto" }
];
function migrateItemType(t) {
  if (t === "weapon") return "weapon1h";
  if (t === "armor") return "chest";
  const valid = ITEM_TYPES.some((x) => x.value === t);
  return valid ? t : "misc";
}
const DEFAULT_META = {
  title: "Mi aventura",
  initialHp: 20,
  initialAttributes: { fuerza: 5, agilidad: 5, carisma: 5, inteligencia: 5 },
  initialInventory: [],
  startNodeId: null
};
function defaultDataFor(kind) {
  if (kind === "situation") {
    return {
      kind: "situation",
      title: "Nueva situación",
      text: "",
      mode: "choices",
      options: [{ id: crypto.randomUUID(), label: "Opción 1" }],
      usableItemId: null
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
      pool: [{ id: crypto.randomUUID(), itemId: null, quantity: 1 }]
    };
  }
  if (kind === "event") {
    return { kind: "event", title: "Evento", text: "", phrase: "" };
  }
  return { kind: "end", title: "Fin", text: "", outcome: "neutral" };
}
function outputsFor(data) {
  if (data.kind === "end") return 0;
  if (data.kind === "combat") return 3;
  if (data.kind === "treasure") return 1;
  if (data.kind === "event") return 1;
  return data.mode === "roll" ? 2 : data.options.length;
}
function outputLabels(data) {
  if (data.kind === "end") return [];
  if (data.kind === "combat") return ["Victoria", "Derrota", "Huida"];
  if (data.kind === "treasure") return ["Continuar"];
  if (data.kind === "event") return ["Continuar"];
  if (data.mode === "roll") return ["Éxito", "Fallo"];
  return data.options.map((o) => o.label || "Opción");
}
function collectEventPhrases(nodes) {
  const set = /* @__PURE__ */ new Set();
  for (const n of Object.values(nodes)) {
    if (n.kind === "event" && n.phrase.trim()) set.add(n.phrase.trim());
  }
  return Array.from(set).sort();
}
async function listMyStories() {
  const { data, error } = await supabase.from("stories").select("id,title,is_published,updated_at,rating_count,rating_sum").order("updated_at", { ascending: false });
  if (error) throw error;
  return data;
}
async function createStory(ownerId, title = "Nueva aventura") {
  const { data, error } = await supabase.from("stories").insert({
    owner_id: ownerId,
    title,
    meta: { ...DEFAULT_META, title },
    nodes: {},
    drawflow: null
  }).select("*").single();
  if (error) throw error;
  return data;
}
async function getStory(id) {
  const { data, error } = await supabase.from("stories").select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  if (!data) throw new Error("Historia no encontrada");
  return data;
}
async function updateStory(id, payload) {
  const { error } = await supabase.from("stories").update(payload).eq("id", id);
  if (error) throw error;
}
async function deleteStory(id) {
  const { error } = await supabase.from("stories").delete().eq("id", id);
  if (error) throw error;
}
async function publishStory(id, snapshot) {
  const { data: current, error: e1 } = await supabase.from("stories").select("meta").eq("id", id).single();
  if (e1) throw e1;
  const meta = { ...current.meta, snapshot };
  const { error } = await supabase.from("stories").update({ is_published: true, published_at: (/* @__PURE__ */ new Date()).toISOString(), meta }).eq("id", id);
  if (error) throw error;
}
async function unpublishStory(id) {
  const { error } = await supabase.from("stories").update({ is_published: false, published_at: null }).eq("id", id);
  if (error) throw error;
}
async function listPublishedStories() {
  const { data, error } = await supabase.from("stories").select("id,title,published_at,rating_count,rating_sum,owner_id").eq("is_published", true).order("published_at", { ascending: false });
  if (error) throw error;
  const rows = data;
  const ownerIds = Array.from(new Set(rows.map((r) => r.owner_id)));
  let names = {};
  if (ownerIds.length) {
    const { data: profiles } = await supabase.from("profiles").select("id,display_name").in("id", ownerIds);
    names = Object.fromEntries((profiles ?? []).map((p) => [p.id, p.display_name]));
  }
  return rows.map((r) => ({ ...r, author_name: names[r.owner_id] ?? null }));
}
async function getPublishedStory(id) {
  const { data, error } = await supabase.from("stories").select("*").eq("id", id).eq("is_published", true).maybeSingle();
  if (error) throw error;
  if (!data) throw new Error("Historia no encontrada o no publicada");
  return data;
}
async function rateStory(storyId, userId, rating) {
  const { error } = await supabase.from("story_ratings").upsert({ story_id: storyId, user_id: userId, rating }, { onConflict: "story_id,user_id" });
  if (error) throw error;
}
async function getMyRating(storyId, userId) {
  const { data, error } = await supabase.from("story_ratings").select("rating").eq("story_id", storyId).eq("user_id", userId).maybeSingle();
  if (error) throw error;
  return data?.rating ?? null;
}
export {
  ATTRIBUTES as A,
  DEFAULT_META as D,
  ITEM_TYPES as I,
  getMyRating as a,
  listMyStories as b,
  createStory as c,
  deleteStory as d,
  getStory as e,
  unpublishStory as f,
  getPublishedStory as g,
  outputLabels as h,
  defaultDataFor as i,
  collectEventPhrases as j,
  listPublishedStories as l,
  migrateItemType as m,
  outputsFor as o,
  publishStory as p,
  rateStory as r,
  updateStory as u
};
