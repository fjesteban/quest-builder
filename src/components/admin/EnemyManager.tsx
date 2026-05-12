import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { storyStore, useStory } from "@/lib/story-store";
import { Trash2, Plus } from "lucide-react";
import { ImageField } from "./ImageField";

export function EnemyManager() {
  const { enemies } = useStory();

  return (
    <div className="flex flex-col gap-3 p-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Enemigos
        </h3>
        <Button
          size="sm"
          variant="outline"
          onClick={() =>
            storyStore.addEnemy({
              id: crypto.randomUUID(),
              name: "Nuevo enemigo",
              hp: 10,
              strength: 5,
              defense: 12,
              damage: 4,
              fleeDC: 12,
            })
          }
        >
          <Plus className="h-3 w-3" /> Añadir
        </Button>
      </div>

      {enemies.length === 0 && (
        <p className="text-xs text-muted-foreground">No hay enemigos todavía.</p>
      )}

      {enemies.map((e) => (
        <div key={e.id} className="rounded-md border bg-card p-2">
          <div className="mb-2 flex items-center gap-2">
            <Input
              value={e.name}
              onChange={(ev) => storyStore.updateEnemy(e.id, { name: ev.target.value })}
              className="h-7 text-sm"
            />
            <Button
              size="icon"
              variant="ghost"
              onClick={() => storyStore.removeEnemy(e.id)}
              className="h-7 w-7"
            >
              <Trash2 className="h-3 w-3" />
            </Button>
          </div>
          <div className="mb-2">
            <ImageField
              value={e.image}
              onChange={(image) => storyStore.updateEnemy(e.id, { image })}
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                ["hp", "HP"],
                ["strength", "Fuerza"],
                ["defense", "Defensa"],
                ["damage", "Daño"],
                ["fleeDC", "DC huida"],
              ] as const
            ).map(([k, lbl]) => (
              <div key={k}>
                <Label className="text-[10px] text-muted-foreground">{lbl}</Label>
                <Input
                  type="number"
                  value={e[k]}
                  onChange={(ev) =>
                    storyStore.updateEnemy(e.id, { [k]: Number(ev.target.value) })
                  }
                  className="h-7 text-sm"
                />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
