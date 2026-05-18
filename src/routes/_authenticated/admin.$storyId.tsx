import { createFileRoute, useParams, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Toaster } from "@/components/ui/sonner";
import { StoryEditor } from "@/components/admin/StoryEditor";
import { setPersistCallback, storyStore } from "@/lib/story-store";
import { fetchLibrary } from "@/lib/library-api";
import {
  getStory,
  publishStory,
  unpublishStory,
  updateStory,
} from "@/lib/stories-api";
import { toast } from "sonner";
import type { StoryMeta, NodeData } from "@/lib/story-types";

export const Route = createFileRoute("/_authenticated/admin/$storyId")({
  component: EditorPage,
});

function EditorPage() {
  const { storyId } = useParams({ from: "/_authenticated/admin/$storyId" });
  const navigate = useNavigate();
  const [loaded, setLoaded] = useState(false);
  const [isPublished, setIsPublished] = useState(false);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let cancelled = false;
    storyStore.reset();
    setLoaded(false);
    (async () => {
      try {
        const [story, lib] = await Promise.all([getStory(storyId), fetchLibrary()]);
        if (cancelled) return;
        storyStore.hydrate({
          storyId: story.id,
          meta: story.meta as StoryMeta,
          nodes: (story.nodes ?? {}) as Record<string, NodeData>,
          drawflow: story.drawflow,
          items: lib.items,
          enemies: lib.enemies,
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
              drawflow: next.drawflow,
            }).catch((e) => {
              console.error(e);
              toast.error("Error al guardar en la nube");
            });
          }, 600);
        });
      } catch (e) {
        console.error(e);
        toast.error("No se pudo cargar la historia");
        navigate({ to: "/admin" });
      }
    })();
    return () => {
      cancelled = true;
      setPersistCallback(null);
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    };
  }, [storyId, navigate]);

  async function togglePublish(next: boolean) {
    try {
      if (next) {
        const s = storyStore.get();
        // Snapshot only items/enemies referenced from nodes
        const itemIds = new Set<string>();
        const enemyIds = new Set<string>();
        for (const n of Object.values(s.nodes)) {
          if (n.kind === "combat" && n.enemyId) enemyIds.add(n.enemyId);
          if (n.kind === "treasure") for (const p of n.pool) if (p.itemId) itemIds.add(p.itemId);
          if (n.kind === "situation" && n.usableItemId) itemIds.add(n.usableItemId);
        }
        for (const e of s.meta.initialInventory) itemIds.add(e.itemId);
        const snapshot = {
          items: s.items.filter((i) => itemIds.has(i.id)),
          enemies: s.enemies.filter((e) => enemyIds.has(e.id)),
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
    return <div className="p-8 text-muted-foreground">Cargando aventura…</div>;
  }

  return (
    <>
      <StoryEditor storyId={storyId} isPublished={isPublished} onPublishToggle={togglePublish} />
      <Toaster richColors position="bottom-right" />
    </>
  );
}
