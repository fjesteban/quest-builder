import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { storyStore, useStory } from "@/lib/story-store";
import { ATTRIBUTES, type Attribute } from "@/lib/story-types";
import { Plus, Trash2 } from "lucide-react";

export function StorySettings() {
  const { meta, items } = useStory();
  const inv = meta.initialInventory ?? [];
  const setInv = (next: typeof inv) => storyStore.setMeta({ initialInventory: next });
  return (
    <div className="flex flex-col gap-3 p-3">
      <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        Ajustes de historia
      </h3>
      <div>
        <Label className="text-xs">Título</Label>
        <Input
          value={meta.title}
          onChange={(e) => storyStore.setMeta({ title: e.target.value })}
          className="h-8"
        />
      </div>
      <div>
        <Label className="text-xs">Vida inicial (HP)</Label>
        <Input
          type="number"
          value={meta.initialHp}
          onChange={(e) => storyStore.setMeta({ initialHp: Number(e.target.value) })}
          className="h-8"
        />
      </div>
      <div className="grid grid-cols-2 gap-2">
        {ATTRIBUTES.map((a) => (
          <div key={a.value}>
            <Label className="text-xs">{a.label}</Label>
            <Input
              type="number"
              min={1}
              max={10}
              value={meta.initialAttributes[a.value as Attribute]}
              onChange={(e) =>
                storyStore.setMeta({
                  initialAttributes: {
                    ...meta.initialAttributes,
                    [a.value]: Number(e.target.value),
                  },
                })
              }
              className="h-8"
            />
          </div>
        ))}
      </div>
      <p className="text-[11px] text-muted-foreground">
        Atributos 1-10. Modificador = atributo − 5. Tiradas: 1d20 + modificador vs DC.
      </p>

      <div className="rounded-md border bg-muted/40 p-2">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-semibold">Inventario inicial</span>
          <Button
            size="sm"
            variant="outline"
            disabled={items.length === 0}
            onClick={() =>
              setInv([...inv, { itemId: items[0]?.id ?? "", quantity: 1 }])
            }
          >
            <Plus className="h-3 w-3" />
          </Button>
        </div>
        {items.length === 0 && (
          <p className="text-[11px] text-muted-foreground">
            Crea objetos en la pestaña Objetos para poder añadirlos.
          </p>
        )}
        <div className="flex flex-col gap-1">
          {inv.map((entry, idx) => (
            <div key={idx} className="flex items-center gap-1">
              <Select
                value={entry.itemId}
                onValueChange={(v) => {
                  const next = [...inv];
                  next[idx] = { ...entry, itemId: v };
                  setInv(next);
                }}
              >
                <SelectTrigger className="h-7 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {items.map((i) => (
                    <SelectItem key={i.id} value={i.id}>
                      {i.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Input
                type="number"
                min={1}
                value={entry.quantity}
                onChange={(e) => {
                  const next = [...inv];
                  next[idx] = { ...entry, quantity: Number(e.target.value) };
                  setInv(next);
                }}
                className="h-7 w-14 text-xs"
              />
              <Button
                size="icon"
                variant="ghost"
                className="h-7 w-7"
                onClick={() => setInv(inv.filter((_, i) => i !== idx))}
              >
                <Trash2 className="h-3 w-3" />
              </Button>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-md border bg-muted/40 p-2 text-xs">
        <div className="font-semibold">Nodo de inicio</div>
        <div className="text-muted-foreground">
          {meta.startNodeId !== null ? `#${meta.startNodeId}` : "Sin definir"}
        </div>
      </div>
    </div>
  );
}
