import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Toaster } from "@/components/ui/sonner";
import { useAuth, signOut } from "@/lib/auth";
import { createStory, deleteStory, listMyStories, type StoryListItem } from "@/lib/stories-api";
import { Plus, Trash2, LogOut, Compass, User } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/admin/")({
  component: StoryListPage,
});

function StoryListPage() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [stories, setStories] = useState<StoryListItem[]>([]);
  const [busy, setBusy] = useState(false);

  async function reload() {
    try {
      setStories(await listMyStories());
    } catch (e) {
      console.error(e);
    }
  }

  useEffect(() => {
    if (user) reload();
  }, [user]);

  async function create() {
    if (!user) return;
    setBusy(true);
    try {
      const s = await createStory(user.id);
      navigate({ to: "/admin/$storyId", params: { storyId: s.id } });
    } catch (e) {
      console.error(e);
      toast.error("No se pudo crear");
    } finally {
      setBusy(false);
    }
  }

  async function remove(id: string) {
    if (!confirm("¿Borrar historia?")) return;
    try {
      await deleteStory(id);
      setStories((s) => s.filter((x) => x.id !== id));
    } catch (e) {
      console.error(e);
      toast.error("Error al borrar");
    }
  }

  if (loading) return <div className="p-8">Cargando…</div>;

  return (
    <div className="min-h-screen bg-background">
      <header className="flex items-center justify-between border-b bg-card px-6 py-3">
        <h1 className="text-lg font-semibold">Mis aventuras</h1>
        <div className="flex items-center gap-2">
          <Button asChild size="sm" variant="ghost">
            <Link to="/explore">
              <Compass className="h-4 w-4" /> Explorar
            </Link>
          </Button>
          <Button asChild size="sm" variant="ghost">
            <Link to="/account">
              <User className="h-4 w-4" /> Cuenta
            </Link>
          </Button>
          <Button size="sm" variant="ghost" onClick={() => signOut()}>
            <LogOut className="h-4 w-4" /> Salir
          </Button>
        </div>
      </header>
      <main className="mx-auto max-w-4xl p-6">
        <Button onClick={create} disabled={busy} className="mb-4">
          <Plus className="h-4 w-4" /> Nueva aventura
        </Button>
        {stories.length === 0 ? (
          <p className="text-sm text-muted-foreground">Aún no tienes aventuras. Crea la primera.</p>
        ) : (
          <div className="grid gap-3">
            {stories.map((s) => (
              <Card key={s.id} className="flex items-center justify-between p-4">
                <Link
                  to="/admin/$storyId"
                  params={{ storyId: s.id }}
                  className="flex-1 hover:underline"
                >
                  <div className="font-semibold">{s.title}</div>
                  <div className="text-xs text-muted-foreground">
                    Actualizada {new Date(s.updated_at).toLocaleDateString()}
                    {s.rating_count > 0 && (
                      <> · ⭐ {(s.rating_sum / s.rating_count).toFixed(1)} ({s.rating_count})</>
                    )}
                  </div>
                </Link>
                <div className="flex items-center gap-2">
                  {s.is_published && <Badge>Publicada</Badge>}
                  <Button size="icon" variant="ghost" onClick={() => remove(s.id)}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </main>
      <Toaster richColors position="bottom-right" />
    </div>
  );
}
