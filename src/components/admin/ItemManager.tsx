import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { storyStore, useStory } from "@/lib/story-store";
import { ATTRIBUTES, ITEM_TYPES, type Attribute, type ItemType } from "@/lib/story-types";
import { Plus, Trash2 } from "lucide-react";
import { ImageField } from "./ImageField";

export function ItemManager() {
  const { items } = useStory();

  return (
    <div className="flex flex-col gap-3 p-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Objetos
        </h3>
        <Button
          size="sm"
          variant="outline"
          onClick={() =>
            storyStore.addItem({
              id: crypto.randomUUID(),
              name: "Nuevo objeto",
              type: "misc",
              description: "",
              modifiers: {},
              hpModifier: 0,
              consumable: false,
            })
          }
        >
          <Plus className="h-3 w-3" /> Añadir
        </Button>
      </div>

      {items.length === 0 && (
        <p className="text-xs text-muted-foreground">
          No hay objetos. Crea armas, armaduras o consumibles que modifiquen los atributos.
        </p>
      )}

      {items.map((it) => (
        <div key={it.id} className="rounded-md border bg-card p-2">
          <div className="mb-2 flex items-center gap-2">
            <Input
              value={it.name}
              onChange={(e) => storyStore.updateItem(it.id, { name: e.target.value })}
              className="h-7 text-sm"
            />
            <Button
              size="icon"
              variant="ghost"
              onClick={() => storyStore.removeItem(it.id)}
              className="h-7 w-7"
            >
              <Trash2 className="h-3 w-3" />
            </Button>
          </div>

          <div className="mb-2">
            <ImageField
              value={it.image}
              onChange={(image) => storyStore.updateItem(it.id, { image })}
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <Label className="text-[10px] text-muted-foreground">Tipo</Label>
              <Select
                value={it.type}
                onValueChange={(v) => storyStore.updateItem(it.id, { type: v as ItemType })}
              >
                <SelectTrigger className="h-7 text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ITEM_TYPES.map((t) => (
                    <SelectItem key={t.value} value={t.value}>
                      {t.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-[10px] text-muted-foreground">HP +/-</Label>
              <Input
                type="number"
                value={it.hpModifier}
                onChange={(e) =>
                  storyStore.updateItem(it.id, { hpModifier: Number(e.target.value) })
                }
                className="h-7 text-sm"
              />
            </div>
          </div>

          <div className="mt-2">
            <Label className="text-[10px] text-muted-foreground">Descripción</Label>
            <Textarea
              value={it.description}
              onChange={(e) => storyStore.updateItem(it.id, { description: e.target.value })}
              rows={2}
              className="text-sm"
            />
          </div>

          <div className="mt-2">
            <Label className="text-[10px] text-muted-foreground">Modificadores de atributo</Label>
            <div className="grid grid-cols-2 gap-2">
              {ATTRIBUTES.map((a) => (
                <div key={a.value} className="flex items-center gap-1">
                  <span className="w-16 text-xs">{a.label}</span>
                  <Input
                    type="number"
                    value={it.modifiers[a.value as Attribute] ?? 0}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      const mods = { ...it.modifiers };
                      if (val === 0) delete mods[a.value as Attribute];
                      else mods[a.value as Attribute] = val;
                      storyStore.updateItem(it.id, { modifiers: mods });
                    }}
                    className="h-7 text-sm"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-2 flex items-center justify-between rounded border bg-muted/30 px-2 py-1">
            <Label className="text-xs">Consumible (se gasta al usar)</Label>
            <Switch
              checked={it.consumable}
              onCheckedChange={(v) => storyStore.updateItem(it.id, { consumable: v })}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
