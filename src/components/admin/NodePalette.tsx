import { Card } from "@/components/ui/card";
import type { NodeKind } from "@/lib/story-types";

const PALETTE: { kind: NodeKind; label: string; desc: string; color: string }[] = [
  { kind: "situation", label: "Situación", desc: "Texto + opciones o tirada", color: "bg-chart-2/15 border-chart-2/40" },
  { kind: "combat", label: "Combate", desc: "Enemigo + 3 salidas", color: "bg-chart-1/15 border-chart-1/40" },
  { kind: "treasure", label: "Tesoro", desc: "Añade un objeto al inventario", color: "bg-chart-3/15 border-chart-3/40" },
  { kind: "event", label: "Evento", desc: "Frase clave para desbloquear nodos", color: "bg-chart-5/15 border-chart-5/40" },
  { kind: "end", label: "Fin de partida", desc: "Sin salidas", color: "bg-chart-4/15 border-chart-4/40" },
];

export function NodePalette() {
  return (
    <div className="flex flex-col gap-2 p-3">
      <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        Nodos
      </h3>
      {PALETTE.map((p) => (
        <Card
          key={p.kind}
          draggable
          onDragStart={(e) => {
            e.dataTransfer.setData("application/x-node-kind", p.kind);
            e.dataTransfer.effectAllowed = "move";
          }}
          className={`cursor-grab border p-3 transition-shadow hover:shadow-md active:cursor-grabbing ${p.color}`}
        >
          <div className="text-sm font-semibold">{p.label}</div>
          <div className="text-xs text-muted-foreground">{p.desc}</div>
        </Card>
      ))}
    </div>
  );
}
