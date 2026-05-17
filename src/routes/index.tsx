import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aventura D20 — Diseñador de historias" },
      {
        name: "description",
        content:
          "Crea historias interactivas tipo elige-tu-aventura con tiradas D20, combate y atributos.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-6">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_30%_20%,oklch(0.6_0.18_265/0.18),transparent_50%),radial-gradient(circle_at_70%_80%,oklch(0.65_0.22_30/0.15),transparent_50%)]" />
      <div className="max-w-2xl text-center">
        <span className="inline-block rounded-full border border-border bg-card px-3 py-1 text-xs uppercase tracking-widest text-muted-foreground">
          D20 · Elige tu aventura
        </span>
        <h1 className="mt-6 text-balance text-5xl font-bold tracking-tight text-foreground sm:text-6xl">
          Diseña tus historias guiadas con dados
        </h1>
        <p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
          Construye tramas interactivas en un canvas visual: situaciones,
          combates y finales conectados con flujos. Atributos, vida y tiradas
          1d20 al estilo de los juegos de rol clásicos.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Button asChild size="lg">
            <Link to="/admin">Abrir el editor</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
