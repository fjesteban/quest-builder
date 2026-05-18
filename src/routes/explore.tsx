import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { listPublishedStories, type PublishedStorySummary } from "@/lib/stories-api";
import { ArrowLeft, Play, Star } from "lucide-react";

export const Route = createFileRoute("/explore")({
  head: () => ({ meta: [{ title: "Explorar aventuras" }] }),
  component: ExplorePage,
});

function ExplorePage() {
  const [stories, setStories] = useState<PublishedStorySummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    listPublishedStories()
      .then(setStories)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <header className="flex items-center justify-between border-b bg-card px-6 py-3">
        <Button asChild size="sm" variant="ghost">
          <Link to="/">
            <ArrowLeft className="h-4 w-4" /> Inicio
          </Link>
        </Button>
        <h1 className="text-lg font-semibold">Aventuras publicadas</h1>
        <div />
      </header>
      <main className="mx-auto max-w-4xl p-6">
        {loading ? (
          <p className="text-sm text-muted-foreground">Cargando…</p>
        ) : stories.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Aún no hay aventuras publicadas. ¡Sé el primero!
          </p>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {stories.map((s) => (
              <Card key={s.id} className="flex flex-col p-4">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="font-semibold">{s.title}</h2>
                  {s.rating_count > 0 && (
                    <Badge variant="secondary" className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-current" />
                      {(s.rating_sum / s.rating_count).toFixed(1)}
                    </Badge>
                  )}
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  por {s.author_name ?? "Anónimo"} ·{" "}
                  {s.rating_count} valoraciones
                </p>
                <Button asChild className="mt-3" size="sm">
                  <Link to="/play/$storyId" params={{ storyId: s.id }}>
                    <Play className="h-3 w-3" /> Jugar
                  </Link>
                </Button>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
