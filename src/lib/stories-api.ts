import { supabase } from "@/integrations/supabase/client";
import {
  DEFAULT_META,
  type Enemy,
  type Item,
  type NodeData,
  type StoryMeta,
} from "./story-types";

export interface StoryRow {
  id: string;
  owner_id: string;
  title: string;
  meta: StoryMeta & { snapshot?: { items: Item[]; enemies: Enemy[] } };
  nodes: Record<string, NodeData>;
  drawflow: unknown;
  is_published: boolean;
  published_at: string | null;
  rating_sum: number;
  rating_count: number;
  updated_at: string;
  created_at: string;
}

export interface StoryListItem {
  id: string;
  title: string;
  is_published: boolean;
  updated_at: string;
  rating_count: number;
  rating_sum: number;
}

export async function listMyStories(): Promise<StoryListItem[]> {
  const { data, error } = await supabase
    .from("stories")
    .select("id,title,is_published,updated_at,rating_count,rating_sum")
    .order("updated_at", { ascending: false });
  if (error) throw error;
  return data as unknown as StoryListItem[];
}

export async function createStory(ownerId: string, title = "Nueva aventura"): Promise<StoryRow> {
  const { data, error } = await supabase
    .from("stories")
    .insert({
      owner_id: ownerId,
      title,
      meta: { ...DEFAULT_META, title } as never,
      nodes: {} as never,
      drawflow: null,
    })
    .select("*")
    .single();
  if (error) throw error;
  return data as unknown as StoryRow;
}

export async function getStory(id: string): Promise<StoryRow> {
  const { data, error } = await supabase.from("stories").select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  if (!data) throw new Error("Historia no encontrada");
  return data as unknown as StoryRow;
}

export interface UpdateStoryPayload {
  title?: string;
  meta?: StoryMeta;
  nodes?: Record<string, NodeData>;
  drawflow?: unknown;
}

export async function updateStory(id: string, payload: UpdateStoryPayload) {
  const { error } = await supabase.from("stories").update(payload as never).eq("id", id);
  if (error) throw error;
}

export async function deleteStory(id: string) {
  const { error } = await supabase.from("stories").delete().eq("id", id);
  if (error) throw error;
}

export async function publishStory(id: string, snapshot: { items: Item[]; enemies: Enemy[] }) {
  const { data: current, error: e1 } = await supabase
    .from("stories")
    .select("meta")
    .eq("id", id)
    .single();
  if (e1) throw e1;
  const meta = { ...(current.meta as unknown as StoryMeta), snapshot };
  const { error } = await supabase
    .from("stories")
    .update({ is_published: true, published_at: new Date().toISOString(), meta: meta as never })
    .eq("id", id);
  if (error) throw error;
}

export async function unpublishStory(id: string) {
  const { error } = await supabase
    .from("stories")
    .update({ is_published: false, published_at: null })
    .eq("id", id);
  if (error) throw error;
}

export interface PublishedStorySummary {
  id: string;
  title: string;
  published_at: string;
  rating_count: number;
  rating_sum: number;
  owner_id: string;
  author_name: string | null;
}

export async function listPublishedStories(): Promise<PublishedStorySummary[]> {
  const { data, error } = await supabase
    .from("stories")
    .select("id,title,published_at,rating_count,rating_sum,owner_id")
    .eq("is_published", true)
    .order("published_at", { ascending: false });
  if (error) throw error;
  const rows = data as unknown as Omit<PublishedStorySummary, "author_name">[];
  const ownerIds = Array.from(new Set(rows.map((r) => r.owner_id)));
  let names: Record<string, string | null> = {};
  if (ownerIds.length) {
    const { data: profiles } = await supabase
      .from("profiles")
      .select("id,display_name")
      .in("id", ownerIds);
    names = Object.fromEntries((profiles ?? []).map((p) => [p.id, p.display_name]));
  }
  return rows.map((r) => ({ ...r, author_name: names[r.owner_id] ?? null }));
}

export async function getPublishedStory(id: string): Promise<StoryRow> {
  const { data, error } = await supabase
    .from("stories")
    .select("*")
    .eq("id", id)
    .eq("is_published", true)
    .maybeSingle();
  if (error) throw error;
  if (!data) throw new Error("Historia no encontrada o no publicada");
  return data as unknown as StoryRow;
}

export async function rateStory(storyId: string, userId: string, rating: number) {
  const { error } = await supabase
    .from("story_ratings")
    .upsert({ story_id: storyId, user_id: userId, rating }, { onConflict: "story_id,user_id" });
  if (error) throw error;
}

export async function getMyRating(storyId: string, userId: string): Promise<number | null> {
  const { data, error } = await supabase
    .from("story_ratings")
    .select("rating")
    .eq("story_id", storyId)
    .eq("user_id", userId)
    .maybeSingle();
  if (error) throw error;
  return data?.rating ?? null;
}
