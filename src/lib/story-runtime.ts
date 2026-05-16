import type { NodeData } from "./story-types";

interface DrawflowConnection {
  node: string;
  output: string;
}
interface DrawflowPort {
  connections?: DrawflowConnection[];
}
interface DrawflowNode {
  id: number;
  outputs?: Record<string, DrawflowPort>;
}
interface DrawflowExport {
  drawflow?: { Home?: { data?: Record<string, DrawflowNode> } };
}

/** Devuelve el id de nodo destino conectado al output con índice `outputIndex` (0-based). */
export function getTargetNodeId(
  drawflow: unknown,
  fromNodeId: string,
  outputIndex: number,
): string | null {
  const data = (drawflow as DrawflowExport)?.drawflow?.Home?.data;
  if (!data) return null;
  const node = data[fromNodeId];
  if (!node?.outputs) return null;
  const port = node.outputs[`output_${outputIndex + 1}`];
  const conn = port?.connections?.[0];
  return conn ? String(conn.node) : null;
}

export type Stance = "offensive" | "defensive" | "normal";

export const STANCES: { value: Stance; label: string; atk: number; def: number; description: string }[] = [
  { value: "offensive", label: "Ofensiva", atk: +2, def: -1, description: "+2 ataque · −1 defensa" },
  { value: "defensive", label: "Defensiva", atk: -1, def: +2, description: "−1 ataque · +2 defensa" },
  { value: "normal", label: "Normal", atk: 0, def: 0, description: "Sin modificadores" },
];

export function rollD20(): number {
  return Math.floor(Math.random() * 20) + 1;
}

/** Selecciona el "objetivo" correcto del nodo origen pasando por nodos Evento (que solo continúan). */
export function followThrough(
  drawflow: unknown,
  nodes: Record<string, NodeData>,
  startId: string | null,
): string | null {
  let current = startId;
  const guard = new Set<string>();
  while (current && nodes[current]?.kind === "event" && !guard.has(current)) {
    guard.add(current);
    current = getTargetNodeId(drawflow, current, 0);
  }
  return current;
}
