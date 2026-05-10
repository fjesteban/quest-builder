declare module "drawflow" {
  export default class Drawflow {
    constructor(container: HTMLElement, render?: unknown, parent?: unknown);
    reroute: boolean;
    editor_mode: "edit" | "fixed" | "view";
    curvature: number;
    reroute_curvature: number;
    reroute_curvature_start_end: number;
    reroute_width: number;
    force_first_input: boolean;
    line_path: number;
    drawflow: { drawflow: { Home: { data: Record<string, unknown> } } };
    start(): void;
    addNode(
      name: string,
      inputs: number,
      outputs: number,
      posx: number,
      posy: number,
      className: string,
      data: Record<string, unknown>,
      html: string,
      typenode?: boolean | string,
    ): number;
    removeNodeId(id: string): void;
    getNodeFromId(id: number | string): {
      id: number;
      name: string;
      data: Record<string, unknown>;
      pos_x: number;
      pos_y: number;
      inputs: Record<string, unknown>;
      outputs: Record<string, unknown>;
    };
    updateNodeDataFromId(id: number | string, data: Record<string, unknown>): void;
    addNodeOutput(id: number | string): void;
    removeNodeOutput(id: number | string, output_class: string): void;
    addConnection(
      id_output: number | string,
      id_input: number | string,
      output_class: string,
      input_class: string,
    ): void;
    clear(): void;
    export(): unknown;
    import(data: unknown): void;
    zoom_in(): void;
    zoom_out(): void;
    zoom_reset(): void;
    on(event: string, callback: (...args: unknown[]) => void): void;
  }
}
