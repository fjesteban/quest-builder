import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { storyStore, useStory } from "@/lib/story-store";
import { useAuth } from "@/lib/auth";
import {
  createEnemyRow,
  deleteEnemyRow,
  updateEnemyRow,
} from "@/lib/library-api";
import { Trash2, Plus } from "lucide-react";
import { ImageField } from "./ImageField";
import { toast } from "sonner";
import type { Enemy } from "@/lib/story-types";

export function EnemyManager() {
  const { enemies } = useStory();
  const { user } = useAuth();

  async function add() {
    if (!user) return;
    try {
      const e = await createEnemyRow(user.id);
      storyStore.addEnemyLocal(e);
    } catch (err) {
      console.error(err);
      toast.error("No se pudo crear el enemigo");
    }
  }

  async function patch(id: string, p: Partial<Enemy>) {
    storyStore.updateEnemyLocal(id, p);
    try {
      await updateEnemyRow(id, p);
    } catch (err) {
      console.error(err);
      toast.error("Error al guardar");
    }
  }

  async function remove(id: string) {
    storyStore.removeEnemyLocal(id);
    try {
      await deleteEnemyRow(id);
    } catch (err) {
      console.error(err);
      toast.error("Error al borrar");
    }
  }

  return (
    <div className="flex flex-col gap-3 p-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Enemigos
        </h3>
        <Button size="sm" variant="outline" onClick={add}>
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
              onChange={(ev) => patch(e.id, { name: ev.target.value })}
              className="h-7 text-sm"
            />
            <Button size="icon" variant="ghost" onClick={() => remove(e.id)} className="h-7 w-7">
              <Trash2 className="h-3 w-3" />
            </Button>
          </div>
          <div className="mb-2">
            <ImageField value={e.image} onChange={(image) => patch(e.id, { image })} />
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
                  onChange={(ev) => patch(e.id, { [k]: Number(ev.target.value) } as Partial<Enemy>)}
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
