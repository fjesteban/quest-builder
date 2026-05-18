import { useEffect, useRef, useState } from "react";
import type Drawflow from "drawflow";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { NodePalette } from "./NodePalette";
import { NodeInspector } from "./NodeInspector";
import { EnemyManager } from "./EnemyManager";
import { ItemManager } from "./ItemManager";
import { StorySettings } from "./StorySettings";
import { storyStore, useStory } from "@/lib/story-store";
import {
  defaultDataFor,
  outputLabels,
  outputsFor,
  type NodeData,
  type NodeKind,
  type StoryFile,
} from "@/lib/story-types";
import { Download, Upload, ZoomIn, ZoomOut, Maximize, Play, Save } from "lucide-react";
import { toast } from "sonner";

function nodeHtml(id: number | string, data: NodeData, isStart: boolean): string {
  const kindLabel =
    data.kind === "situation"
      ? "Situación"
      : data.kind === "combat"
        ? "Combate"
        : data.kind === "treasure"
          ? "Tesoro"
          : data.kind === "event"
            ? "Evento"
            : "Fin";
  const labels = outputLabels(data);
  const outsHtml = labels
    .map(
      (l, i) =>
        `<div class="story-node-out"><span class="story-node-out-dot"></span><span>${escapeHtml(l)}</span><span class="story-node-out-idx">#${i + 1}</span></div>`,
    )
    .join("");
  return `
    <div class="story-node story-node-${data.kind}${isStart ? " story-node-start" : ""}" data-node-id="${id}">
      <div class="story-node-head">
        <span class="story-node-kind">${kindLabel}</span>
        ${isStart ? '<span class="story-node-badge">INICIO</span>' : ""}
      </div>
      <div class="story-node-title">${escapeHtml(data.title || "(sin título)")}</div>
      ${outsHtml ? `<div class="story-node-outs">${outsHtml}</div>` : '<div class="story-node-outs"><div class="story-node-out story-node-out-empty">— sin salida —</div></div>'}
    </div>
  `;
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

interface StoryEditorProps {
  storyId: string;
  onPublishToggle?: (next: boolean) => Promise<void> | void;
  isPublished?: boolean;
}

export function StoryEditor({ storyId, onPublishToggle, isPublished }: StoryEditorProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const editorRef = useRef<Drawflow | null>(null);
  const [mounted, setMounted] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [tab, setTab] = useState("palette");
  const story = useStory();
  const storyRef = useRef(story);
  storyRef.current = story;

  // Init drawflow on client
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || !containerRef.current) return;
    let cancelled = false;
    let editor: Drawflow | null = null;

    (async () => {
      const mod = await import("drawflow");
      await import("drawflow/dist/drawflow.min.css");
      if (cancelled || !containerRef.current) return;
      const DrawflowCtor = mod.default;
      editor = new DrawflowCtor(containerRef.current);
      editor.reroute = true;
      editor.curvature = 0.5;
      editor.start();
      editorRef.current = editor;

      const saved = storyRef.current.drawflow;
      if (saved) {
        try {
          editor.import(saved);
        } catch (err) {
          console.error("Failed to import drawflow", err);
        }
      }

      const saveExport = () => {
        if (!editorRef.current) return;
        storyStore.setDrawflow(editorRef.current.export());
      };

      editor.on("nodeSelected", (id: unknown) => setSelectedId(Number(id)));
      editor.on("nodeUnselected", () => setSelectedId(null));
      editor.on("nodeRemoved", (id: unknown) => {
        storyStore.removeNode(String(id));
        setSelectedId(null);
        saveExport();
      });
      editor.on("nodeMoved", saveExport);
      editor.on("connectionCreated", saveExport);
      editor.on("connectionRemoved", saveExport);
    })();

    return () => {
      cancelled = true;
      editorRef.current = null;
    };
  }, [mounted]);

  // Re-render node HTML / outputs when its data changes
  useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;
    const startId = story.meta.startNodeId;
    Object.entries(story.nodes).forEach(([id, data]) => {
      try {
        const nodeInfo = editor.getNodeFromId(id);
        if (!nodeInfo) return;
        const desired = outputsFor(data);
        const current = Object.keys(nodeInfo.outputs ?? {}).length;
        if (desired > current) {
          for (let i = 0; i < desired - current; i++) editor.addNodeOutput(id);
        } else if (desired < current) {
          for (let i = current; i > desired; i--) editor.removeNodeOutput(id, `output_${i}`);
        }
        const el = document.getElementById(`node-${id}`);
        const content = el?.querySelector(".drawflow_content_node");
        if (content) {
          content.innerHTML = nodeHtml(id, data, startId === Number(id));
        }
      } catch (err) {
        console.error("update node failed", id, err);
      }
    });
  }, [story.nodes, story.meta.startNodeId]);

  function onCanvasDragOver(e: React.DragEvent) {
    if (e.dataTransfer.types.includes("application/x-node-kind")) {
      e.preventDefault();
      e.dataTransfer.dropEffect = "move";
    }
  }

  function onCanvasDrop(e: React.DragEvent) {
    const kind = e.dataTransfer.getData("application/x-node-kind") as NodeKind;
    if (!kind || !editorRef.current || !containerRef.current) return;
    e.preventDefault();
    const rect = containerRef.current.getBoundingClientRect();
    // Drawflow internal coords (account for zoom/translate)
    const editor = editorRef.current as unknown as {
      precanvas: HTMLElement;
      zoom: number;
      canvas_x: number;
      canvas_y: number;
    };
    const zoom = editor.zoom ?? 1;
    const x = (e.clientX - rect.left - (editor.canvas_x ?? 0)) / zoom;
    const y = (e.clientY - rect.top - (editor.canvas_y ?? 0)) / zoom;
    const data = defaultDataFor(kind);
    const outs = outputsFor(data);
    const id = editorRef.current.addNode(
      kind,
      1,
      outs,
      x,
      y,
      `story-node-wrapper story-node-wrapper-${kind}`,
      {},
      nodeHtml("new", data, false),
    );
    storyStore.setNode(String(id), data);
    // Re-render with real id
    const el = document.getElementById(`node-${id}`);
    const content = el?.querySelector(".drawflow_content_node");
    if (content) content.innerHTML = nodeHtml(id, data, false);
    storyStore.setDrawflow(editorRef.current.export());
  }

  function deleteNode(id: number) {
    editorRef.current?.removeNodeId(`node-${id}`);
  }

  function exportJson() {
    const data = storyStore.exportJson();
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${story.meta.title || "story"}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function importJson(file: File) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as StoryFile;
        storyStore.replaceAll(parsed);
        if (editorRef.current && parsed.drawflow) {
          editorRef.current.clear();
          editorRef.current.import(parsed.drawflow);
        }
        toast.success("Historia importada");
      } catch (err) {
        console.error(err);
        toast.error("JSON inválido");
      }
    };
    reader.readAsText(file);
  }

  function openPlayMode() {
    window.open(`/play/${storyId}`, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="flex h-screen w-full flex-col bg-background">
      <header className="flex items-center justify-between border-b bg-card px-4 py-2">
        <div className="flex items-center gap-3">
          <h1 className="text-base font-semibold">{story.meta.title}</h1>
          <span className="text-xs text-muted-foreground">
            {Object.keys(story.nodes).length} nodos
          </span>
        </div>
        <div className="flex items-center gap-2">
          {onPublishToggle && (
            <Button
              size="sm"
              variant={isPublished ? "secondary" : "default"}
              onClick={() => onPublishToggle(!isPublished)}
            >
              {isPublished ? "Despublicar" : "Publicar"}
            </Button>
          )}
          <Button size="sm" onClick={openPlayMode}>
            <Play className="h-3 w-3" /> Probar
          </Button>
          <Button size="sm" variant="outline" onClick={exportJson}>
            <Download className="h-3 w-3" /> Exportar
          </Button>
          <label>
            <input
              type="file"
              accept="application/json"
              hidden
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) importJson(f);
                e.target.value = "";
              }}
            />
            <Button size="sm" variant="outline" asChild>
              <span>
                <Upload className="h-3 w-3" /> Importar
              </span>
            </Button>
          </label>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Left panel */}
        <Card className="m-2 flex w-72 flex-col overflow-hidden rounded-lg p-0">
          <Tabs value={tab} onValueChange={setTab} className="flex flex-1 flex-col">
            <TabsList className="m-2 grid grid-cols-4">
              <TabsTrigger value="palette">Nodos</TabsTrigger>
              <TabsTrigger value="enemies">Enemigos</TabsTrigger>
              <TabsTrigger value="items">Objetos</TabsTrigger>
              <TabsTrigger value="settings">Ajustes</TabsTrigger>
            </TabsList>
            <ScrollArea className="flex-1">
              <TabsContent value="palette" className="m-0">
                <NodePalette />
              </TabsContent>
              <TabsContent value="enemies" className="m-0">
                <EnemyManager />
              </TabsContent>
              <TabsContent value="items" className="m-0">
                <ItemManager />
              </TabsContent>
              <TabsContent value="settings" className="m-0">
                <StorySettings />
              </TabsContent>
            </ScrollArea>
          </Tabs>
        </Card>

        {/* Canvas */}
        <div className="relative my-2 flex-1 overflow-hidden">
          <div
            ref={containerRef}
            className="story-canvas h-full w-full rounded-lg border bg-muted/30"
            onDragOver={onCanvasDragOver}
            onDrop={onCanvasDrop}
          />
          <div className="absolute bottom-4 right-4 flex gap-1 rounded-md border bg-card p-1 shadow">
            <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => editorRef.current?.zoom_in()}>
              <ZoomIn className="h-3 w-3" />
            </Button>
            <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => editorRef.current?.zoom_out()}>
              <ZoomOut className="h-3 w-3" />
            </Button>
            <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => editorRef.current?.zoom_reset()}>
              <Maximize className="h-3 w-3" />
            </Button>
          </div>
          {Object.keys(story.nodes).length === 0 && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="rounded-lg border-2 border-dashed border-muted-foreground/30 bg-card/60 px-6 py-4 text-sm text-muted-foreground">
                Arrastra un nodo desde la paleta de la izquierda
              </div>
            </div>
          )}
        </div>

        {/* Right inspector */}
        <Card className="inspector-panel m-2 flex w-[26rem] flex-col overflow-hidden rounded-lg p-0 text-sm">
          <div className="border-b px-3 py-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Inspector
          </div>
          <ScrollArea className="flex-1">
            <NodeInspector selectedId={selectedId} onDelete={deleteNode} />
          </ScrollArea>
        </Card>
      </div>
    </div>
  );
}
