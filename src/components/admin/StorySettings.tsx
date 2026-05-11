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
  const { meta } = useStory();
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
      <div className="rounded-md border bg-muted/40 p-2 text-xs">
        <div className="font-semibold">Nodo de inicio</div>
        <div className="text-muted-foreground">
          {meta.startNodeId !== null ? `#${meta.startNodeId}` : "Sin definir"}
        </div>
      </div>
    </div>
  );
}
