import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { storyStore, useStory } from "@/lib/story-store";
import {
  ATTRIBUTES,
  collectEventPhrases,
  type Attribute,
  type NodeData,
  type SituationData,
} from "@/lib/story-types";
import { Plus, Star, Trash2 } from "lucide-react";

interface Props {
  selectedId: number | null;
  onDelete: (id: number) => void;
}

export function NodeInspector({ selectedId, onDelete }: Props) {
  const { nodes, enemies, items, meta } = useStory();

  if (selectedId === null) {
    return (
      <div className="p-4 text-sm text-muted-foreground">
        Selecciona un nodo del canvas para editarlo.
      </div>
    );
  }

  const data = nodes[String(selectedId)];
  if (!data) {
    return (
      <div className="p-4 text-sm text-muted-foreground">
        Nodo sin datos. Recarga la página.
      </div>
    );
  }

  const update = (patch: Partial<NodeData>) =>
    storyStore.setNode(String(selectedId), { ...data, ...patch } as NodeData);

  const isStart = meta.startNodeId === selectedId;

  return (
    <div className="flex flex-col gap-3 p-3">
      <div className="flex items-center justify-between">
        <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
          Nodo #{selectedId} · {data.kind}
        </span>
        <div className="flex gap-1">
          <Button
            size="icon"
            variant={isStart ? "default" : "outline"}
            className="h-7 w-7"
            title="Marcar como inicio"
            onClick={() =>
              storyStore.setMeta({ startNodeId: isStart ? null : selectedId })
            }
          >
            <Star className="h-3 w-3" />
          </Button>
          <Button
            size="icon"
            variant="outline"
            className="h-7 w-7"
            onClick={() => onDelete(selectedId)}
          >
            <Trash2 className="h-3 w-3" />
          </Button>
        </div>
      </div>

      <div>
        <Label className="text-xs">Título</Label>
        <Input
          value={data.title}
          onChange={(e) => update({ title: e.target.value } as Partial<NodeData>)}
          className="h-8"
        />
      </div>

      <div>
        <Label className="text-xs">Texto</Label>
        <Textarea
          value={data.text}
          onChange={(e) => update({ text: e.target.value } as Partial<NodeData>)}
          rows={4}
        />
      </div>

      {data.kind === "situation" && <SituationFields data={data} update={update} />}

      {data.kind === "combat" && (
        <div>
          <Label className="text-xs">Enemigo</Label>
          <Select
            value={data.enemyId ?? ""}
            onValueChange={(v) => update({ enemyId: v || null })}
          >
            <SelectTrigger className="h-8">
              <SelectValue placeholder="Selecciona un enemigo" />
            </SelectTrigger>
            <SelectContent>
              {enemies.length === 0 && (
                <div className="px-2 py-1 text-xs text-muted-foreground">
                  Crea un enemigo en la pestaña Enemigos.
                </div>
              )}
              {enemies.map((e) => (
                <SelectItem key={e.id} value={e.id}>
                  {e.name} (HP {e.hp})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="mt-2 text-[11px] text-muted-foreground">
            Salidas fijas: Victoria · Derrota · Huida.
          </p>
        </div>
      )}

      {data.kind === "treasure" && (
        <>
          <div>
            <div className="mb-1 flex items-center justify-between">
              <Label className="text-xs">Pool de objetos posibles</Label>
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  update({
                    pool: [
                      ...data.pool,
                      { id: crypto.randomUUID(), itemId: null, quantity: 1 },
                    ],
                  } as Partial<NodeData>)
                }
              >
                <Plus className="h-3 w-3" />
              </Button>
            </div>
            <div className="flex flex-col gap-2">
              {data.pool.map((entry, i) => (
                <div key={entry.id} className="flex items-center gap-1">
                  <span className="w-5 text-center text-xs text-muted-foreground">{i + 1}</span>
                  <Select
                    value={entry.itemId ?? ""}
                    onValueChange={(v) => {
                      const pool = data.pool.map((p) =>
                        p.id === entry.id ? { ...p, itemId: v || null } : p,
                      );
                      update({ pool } as Partial<NodeData>);
                    }}
                  >
                    <SelectTrigger className="h-8 flex-1">
                      <SelectValue placeholder="Objeto" />
                    </SelectTrigger>
                    <SelectContent>
                      {items.length === 0 && (
                        <div className="px-2 py-1 text-xs text-muted-foreground">
                          Crea un objeto en la pestaña Objetos.
                        </div>
                      )}
                      {items.map((it) => (
                        <SelectItem key={it.id} value={it.id}>
                          {it.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Input
                    type="number"
                    min={1}
                    value={entry.quantity}
                    onChange={(e) => {
                      const pool = data.pool.map((p) =>
                        p.id === entry.id ? { ...p, quantity: Number(e.target.value) } : p,
                      );
                      update({ pool } as Partial<NodeData>);
                    }}
                    className="h-8 w-14"
                  />
                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-7 w-7"
                    disabled={data.pool.length <= 1}
                    onClick={() =>
                      update({
                        pool: data.pool.filter((p) => p.id !== entry.id),
                      } as Partial<NodeData>)
                    }
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
          <p className="text-[11px] text-muted-foreground">
            Al jugarse, se entregará un objeto aleatorio del pool. Una sola salida: Continuar.
          </p>
        </>
      )}

      {data.kind === "end" && (
        <div>
          <Label className="text-xs">Tipo de final</Label>
          <Select
            value={data.outcome}
            onValueChange={(v) => update({ outcome: v as "victory" | "defeat" | "neutral" })}
          >
            <SelectTrigger className="h-8">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="victory">Victoria</SelectItem>
              <SelectItem value="defeat">Derrota</SelectItem>
              <SelectItem value="neutral">Neutro</SelectItem>
            </SelectContent>
          </Select>
        </div>
      )}

      {data.kind === "event" && (
        <div>
          <Label className="text-xs">Frase / clave del evento</Label>
          <Input
            value={data.phrase}
            onChange={(e) => update({ phrase: e.target.value } as Partial<NodeData>)}
            placeholder="Ej. La contraseña del guardia"
            className="h-8"
          />
          <p className="mt-1 text-[11px] text-muted-foreground">
            Al pasar por este nodo el jugador aprende esta frase. Otros nodos podrán requerirla
            para ser accesibles.
          </p>
        </div>
      )}

      {data.kind !== "event" && <GateField data={data} update={update} />}
    </div>
  );
}

function GateField({
  data,
  update,
}: {
  data: Exclude<NodeData, { kind: "event" }>;
  update: (patch: Partial<NodeData>) => void;
}) {
  const { nodes } = useStory();
  const phrases = collectEventPhrases(nodes);
  const current = data.requiredEventPhrase ?? "__none__";
  return (
    <div className="border-t pt-3">
      <Label className="text-xs">Requiere evento (opcional)</Label>
      <Select
        value={current}
        onValueChange={(v) =>
          update({ requiredEventPhrase: v === "__none__" ? null : v } as Partial<NodeData>)
        }
      >
        <SelectTrigger className="h-8">
          <SelectValue placeholder="Sin requisito" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="__none__">Sin requisito</SelectItem>
          {phrases.length === 0 && (
            <div className="px-2 py-1 text-xs text-muted-foreground">
              Crea un nodo Evento con una frase para usarlo aquí.
            </div>
          )}
          {phrases.map((p) => (
            <SelectItem key={p} value={p}>
              {p}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <p className="mt-1 text-[11px] text-muted-foreground">
        Si se define, este nodo solo será accesible para jugadores que conozcan la frase.
      </p>
    </div>
  );
}

function SituationFields({
  data,
  update,
}: {
  data: SituationData;
  update: (patch: Partial<NodeData>) => void;
}) {
  const { items } = useStory();
  return (
    <>
      <div>
        <Label className="text-xs">Modo de resolución</Label>
        <Select
          value={data.mode}
          onValueChange={(v) => {
            if (v === "roll") {
              update({
                mode: "roll",
                attribute: "fuerza",
                dc: 12,
              } as Partial<NodeData>);
            } else {
              update({
                mode: "choices",
                options: [{ id: crypto.randomUUID(), label: "Opción 1" }],
              } as Partial<NodeData>);
            }
          }}
        >
          <SelectTrigger className="h-8">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="choices">Opciones libres</SelectItem>
            <SelectItem value="roll">Tirada (éxito/fallo)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {data.mode === "roll" ? (
        <div className="grid grid-cols-2 gap-2">
          <div>
            <Label className="text-xs">Atributo</Label>
            <Select
              value={data.attribute}
              onValueChange={(v) => update({ attribute: v as Attribute } as Partial<NodeData>)}
            >
              <SelectTrigger className="h-8">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {ATTRIBUTES.map((a) => (
                  <SelectItem key={a.value} value={a.value}>
                    {a.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-xs">Dificultad (DC)</Label>
            <Input
              type="number"
              min={5}
              max={25}
              value={data.dc}
              onChange={(e) => update({ dc: Number(e.target.value) } as Partial<NodeData>)}
              className="h-8"
            />
          </div>
        </div>
      ) : (
        <div>
          <div className="mb-1 flex items-center justify-between">
            <Label className="text-xs">Opciones</Label>
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                update({
                  options: [
                    ...data.options,
                    { id: crypto.randomUUID(), label: `Opción ${data.options.length + 1}` },
                  ],
                } as Partial<NodeData>)
              }
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>
          <div className="flex flex-col gap-1">
            {data.options.map((opt, i) => (
              <div key={opt.id} className="flex items-center gap-1">
                <span className="w-5 text-center text-xs text-muted-foreground">{i + 1}</span>
                <Input
                  value={opt.label}
                  onChange={(e) => {
                    const options = data.options.map((o) =>
                      o.id === opt.id ? { ...o, label: e.target.value } : o,
                    );
                    update({ options } as Partial<NodeData>);
                  }}
                  className="h-7 text-sm"
                />
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-7 w-7"
                  disabled={data.options.length <= 1}
                  onClick={() =>
                    update({
                      options: data.options.filter((o) => o.id !== opt.id),
                    } as Partial<NodeData>)
                  }
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            ))}
          </div>
          <p className="mt-2 text-[11px] text-muted-foreground">
            Cada opción crea una salida en el nodo. Al cambiarlas se reinician las conexiones de ese nodo.
          </p>
        </div>
      )}

      <div>
        <Label className="text-xs">Objeto utilizable (opcional)</Label>
        <Select
          value={data.usableItemId ?? "__none__"}
          onValueChange={(v) =>
            update({ usableItemId: v === "__none__" ? null : v } as Partial<NodeData>)
          }
        >
          <SelectTrigger className="h-8">
            <SelectValue placeholder="Ninguno" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="__none__">Ninguno</SelectItem>
            {items.map((i) => (
              <SelectItem key={i.id} value={i.id}>
                {i.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <p className="mt-1 text-[11px] text-muted-foreground">
          Si el jugador lo tiene, podrá usarlo aquí (aplicará sus modificadores).
        </p>
      </div>
    </>
  );
}
