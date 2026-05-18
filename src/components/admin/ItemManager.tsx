import { useState } from "react";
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { storyStore, useStory } from "@/lib/story-store";
import { useAuth } from "@/lib/auth";
import {
  createItemRow,
  deleteItemRow,
  updateItemRow,
} from "@/lib/library-api";
import {
  ATTRIBUTES,
  ITEM_TYPES,
  type Attribute,
  type Item,
  type ItemType,
} from "@/lib/story-types";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { ImageField } from "./ImageField";
import { toast } from "sonner";

function itemStatsLine(it: Item): string {
  const parts: string[] = [];
  for (const a of ATTRIBUTES) {
    const v = it.modifiers[a.value as Attribute];
    if (v) parts.push(`${a.label.slice(0, 3)} ${v > 0 ? "+" : ""}${v}`);
  }
  if (it.hpModifier) parts.push(`HP ${it.hpModifier > 0 ? "+" : ""}${it.hpModifier}`);
  return parts.join(" · ");
}

export function ItemManager() {
  const { items } = useStory();
  const { user } = useAuth();
  const [editingId, setEditingId] = useState<string | null>(null);

  const editing = items.find((i) => i.id === editingId) ?? null;

  async function patch(id: string, p: Partial<Item>) {
    storyStore.updateItemLocal(id, p);
    try {
      await updateItemRow(id, p);
    } catch (err) {
      console.error(err);
      toast.error("Error al guardar");
    }
  }

  async function add(type: ItemType) {
    if (!user) return;
    try {
      const it = await createItemRow(user.id, type);
      storyStore.addItemLocal(it);
      setEditingId(it.id);
    } catch (err) {
      console.error(err);
      toast.error("No se pudo crear el objeto");
    }
  }

  async function remove(id: string) {
    storyStore.removeItemLocal(id);
    try {
      await deleteItemRow(id);
    } catch (err) {
      console.error(err);
      toast.error("Error al borrar");
    }
  }

  return (
    <div className="flex flex-col gap-4 p-3">
      {ITEM_TYPES.map((cat) => {
        const list = items.filter((i) => i.type === cat.value);
        return (
          <section key={cat.value}>
            <div className="mb-2 flex items-center justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {cat.label}
                <span className="ml-1 text-[10px] text-muted-foreground/70">({list.length})</span>
              </h3>
              <Button
                size="sm"
                variant="ghost"
                className="h-6 px-2 text-xs"
                onClick={() => add(cat.value)}
              >
                <Plus className="h-3 w-3" /> Añadir
              </Button>
            </div>

            {list.length === 0 ? (
              <p className="text-[11px] text-muted-foreground/70">— vacío —</p>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                {list.map((it) => (
                  <div key={it.id} className="flex flex-col rounded-md border bg-card p-2 text-xs">
                    <div className="mb-1 aspect-square w-full overflow-hidden rounded bg-muted/40">
                      {it.image ? (
                        <img src={it.image} alt={it.name} className="h-full w-full object-cover" />
                      ) : (
                        <div className="grid h-full w-full place-items-center text-[10px] text-muted-foreground">
                          sin imagen
                        </div>
                      )}
                    </div>
                    <div className="truncate font-medium" title={it.name}>
                      {it.name}
                    </div>
                    <div className="mb-1 line-clamp-2 min-h-[1.5em] text-[10px] text-muted-foreground">
                      {itemStatsLine(it) || "—"}
                    </div>
                    <div className="mt-auto flex gap-1">
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-6 flex-1 px-2 text-[11px]"
                        onClick={() => setEditingId(it.id)}
                      >
                        <Pencil className="h-3 w-3" /> Editar
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-6 px-2 text-[11px] text-destructive hover:text-destructive"
                        onClick={() => remove(it.id)}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        );
      })}

      <Dialog open={!!editing} onOpenChange={(o) => !o && setEditingId(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Editar objeto</DialogTitle>
          </DialogHeader>
          {editing && <ItemEditForm item={editing} onPatch={patch} />}
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingId(null)}>
              Cerrar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function ItemEditForm({
  item: it,
  onPatch,
}: {
  item: Item;
  onPatch: (id: string, p: Partial<Item>) => void;
}) {
  return (
    <div className="flex flex-col gap-3">
      <div>
        <Label className="text-xs">Nombre</Label>
        <Input value={it.name} onChange={(e) => onPatch(it.id, { name: e.target.value })} />
      </div>

      <ImageField value={it.image} onChange={(image) => onPatch(it.id, { image })} />

      <div className="grid grid-cols-2 gap-2">
        <div>
          <Label className="text-xs">Categoría</Label>
          <Select
            value={it.type}
            onValueChange={(v) => onPatch(it.id, { type: v as ItemType })}
          >
            <SelectTrigger>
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
          <Label className="text-xs">HP +/-</Label>
          <Input
            type="number"
            value={it.hpModifier}
            onChange={(e) => onPatch(it.id, { hpModifier: Number(e.target.value) })}
          />
        </div>
      </div>

      <div>
        <Label className="text-xs">Descripción</Label>
        <Textarea
          value={it.description}
          onChange={(e) => onPatch(it.id, { description: e.target.value })}
          rows={3}
        />
      </div>

      <div>
        <Label className="text-xs">Modificadores de atributo</Label>
        <div className="grid grid-cols-2 gap-2">
          {ATTRIBUTES.map((a) => (
            <div key={a.value} className="flex items-center gap-1">
              <span className="w-20 text-xs">{a.label}</span>
              <Input
                type="number"
                value={it.modifiers[a.value as Attribute] ?? 0}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  const mods = { ...it.modifiers };
                  if (val === 0) delete mods[a.value as Attribute];
                  else mods[a.value as Attribute] = val;
                  onPatch(it.id, { modifiers: mods });
                }}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between rounded border bg-muted/30 px-2 py-1">
        <Label className="text-xs">Consumible (se gasta al usar)</Label>
        <Switch
          checked={it.consumable}
          onCheckedChange={(v) => onPatch(it.id, { consumable: v })}
        />
      </div>
    </div>
  );
}
