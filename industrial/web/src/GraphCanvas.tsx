// AntV G6 canvas. THE graph instance is created exactly once and kept stable:
// every refresh goes through `graph.setData(data); graph.draw()` on that same
// instance. Gestures are direct: node drag moves, port drag connects, canvas
// drag pans; Space/middle-button pans over any target.

import type { Graph } from "@antv/g6";
import { useEffect, useMemo, useRef, useState, type DragEvent } from "react";
import { alignmentGuides, graphBehaviors, graphOptions, positionsFromG6, workflowToG6 } from "./graph-model";
import type { ExecutionStateView, NodeDescriptor, WorkflowDefinition } from "./types";

export interface GraphCanvasProps {
  definition: WorkflowDefinition;
  catalog: ReadonlyMap<string, NodeDescriptor>;
  selectedId: string | null;
  selectedIds: string[];
  execution?: ExecutionStateView | null;
  onSelect: (id: string | null) => void;
  onDropNode: (nodeTypeId: string, x: number, y: number) => void;
  onCreateEdge: (source: string, target: string) => { sourcePort: string; targetPort: string } | null;
  onPositions: (positions: Record<string, { x: number; y: number }>) => void;
  onSelectIds?: (ids: string[]) => void;
  onGraphReady?: (graph: any) => void;
  onSelectEdge?: (id: string | null) => void;
  onDeleteNodeById?: (id: string) => void;
  onDuplicateNode?: (id: string) => void;
  onDeleteEdgeById?: (id: string) => void;
}

interface Callbacks {
  onSelect: GraphCanvasProps["onSelect"];
  onDropNode: GraphCanvasProps["onDropNode"];
  onCreateEdge: GraphCanvasProps["onCreateEdge"];
  onPositions: GraphCanvasProps["onPositions"];
  onSelectIds?: GraphCanvasProps["onSelectIds"];
  onSelectEdge?: GraphCanvasProps["onSelectEdge"];
  selectedIds?: string[];
}

const nodeIdOf = (event: unknown): string | undefined => {
  const e = event as { targetType?: string; target?: { id?: string } };
  return e?.targetType === "node" ? e.target?.id : undefined;
};

export function GraphCanvas(props: GraphCanvasProps) {
  const { definition, catalog, selectedId, selectedIds, execution,
    onSelect, onDropNode, onCreateEdge, onPositions, onSelectIds, onGraphReady,
    onSelectEdge, onDeleteNodeById, onDuplicateNode, onDeleteEdgeById } = props;
  const containerRef = useRef<HTMLDivElement>(null);
  const graphRef = useRef<Graph | null>(null);
  const readyRef = useRef(false);
  const panModifierRef = useRef(false);
  const connectionStateRef = useRef({ armed: false });
  const gestureOriginRef = useRef<{ x: number; y: number } | null>(null);
  const [menu, setMenu] = useState<{ x: number; y: number; type: "node" | "edge"; id: string } | null>(null);
  const [alignGuides, setAlignGuides] = useState<string[]>([]);
  const callbacks = useRef<Callbacks>({ onSelect, onDropNode, onCreateEdge, onPositions });
  callbacks.current = { onSelect, onDropNode, onCreateEdge, onPositions, onSelectIds, onSelectEdge };

  const effectiveSelection = selectedIds.length
    ? selectedIds
    : selectedId ? [selectedId] : [];
  const data = useMemo(
    () => workflowToG6(definition, catalog, effectiveSelection, execution),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [definition, catalog, selectedIds, selectedId, execution]);
  const initialData = useRef(data);
  initialData.current = data;
  const allowedRef = useRef<ReadonlySet<string>>(new Set());
  allowedRef.current = new Set(definition.nodes.map((node) => node.id));

  useEffect(() => {
    const down = (event: KeyboardEvent) => {
      if (event.code === "Space" && !event.repeat) panModifierRef.current = true;
    };
    const up = (event: KeyboardEvent) => {
      if (event.code === "Space") panModifierRef.current = false;
    };
    const blur = () => { panModifierRef.current = false; };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", blur);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", blur);
    };
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || readyRef.current) return;
    let disposed = false;
    void import("@antv/g6").then(({ Graph: G6Graph }) => {
      if (disposed || !containerRef.current || readyRef.current) return;
      const base = graphOptions(initialData.current, container);
      const graph = new G6Graph({
        ...base,
        behaviors: graphBehaviors({
          graph: {
            getNodeData: () => graphRef.current?.getNodeData() ?? [],
            getCanvasByClient: (point) => {
              const p = graphRef.current?.getCanvasByClient(point) ?? point;
              return [p[0], p[1]];
            },
          },
          isPanModifier: () => panModifierRef.current,
          gestureOrigin: () => gestureOriginRef.current,
          connectionState: connectionStateRef.current,
          allowedIds: () => allowedRef.current,
          onPositions: (positions) => callbacks.current.onPositions(positions),
          onAlign: (guides) => setAlignGuides((previous) =>
            guides.length > 0 ? guides : previous),
          onSelectIds: (ids) => onSelectIds?.(ids),
          onCreateEdge: (source, target) => callbacks.current.onCreateEdge(source, target),
        }),
      } as ConstructorParameters<typeof G6Graph>[0]);
      graph.on("node:click", (event: unknown) => {
        const id = nodeIdOf(event);
        if (id) callbacks.current.onSelect(id);
      });
      graph.on("edge:click", (event: unknown) => {
        const e = event as { target?: { id?: string } };
        callbacks.current.onSelectEdge?.(e.target?.id ?? null);
      });
      graph.on("node:contextmenu", (event: unknown) => {
        const e = event as { client?: { x: number; y: number }; target?: { id?: string } };
        if (e.target?.id) setMenu({ x: e.client?.x ?? 0, y: e.client?.y ?? 0,
          type: "node", id: e.target.id });
      });
      graph.on("edge:contextmenu", (event: unknown) => {
        const e = event as { client?: { x: number; y: number }; target?: { id?: string } };
        if (e.target?.id) setMenu({ x: e.client?.x ?? 0, y: e.client?.y ?? 0,
          type: "edge", id: e.target.id });
      });
      graph.on("canvas:click", () => callbacks.current.onSelect(null));
      graph.on("pointerdown", (event: unknown) => {
        const e = event as { client?: { x: number; y: number } };
        gestureOriginRef.current = e.client ? { x: e.client.x, y: e.client.y } : null;
      });
      graph.on("pointerup", () => {
        // create-edge finishes its own drop gesture inside this same event;
        // clearing armed synchronously would cancel an in-flight connection.
        queueMicrotask(() => {
          connectionStateRef.current.armed = false;
          gestureOriginRef.current = null;
        });
      });
      graphRef.current = graph;
      // Expose the live instance on its container for real-browser E2E.
      (container as HTMLElement & { __industrialGraph?: Graph }).__industrialGraph = graph;
      onGraphReady?.(graph);
      readyRef.current = true;
      void graph.render();
    });
    return () => { disposed = true; };
  }, []);

  useEffect(() => {
    const graph = graphRef.current;
    if (!graph || !readyRef.current) return;
    graph.setData(data);
    void graph.draw();
  }, [data]);

  useEffect(() => () => {
    graphRef.current?.destroy();
    graphRef.current = null;
    readyRef.current = false;
  }, []);

  const snapToGrid = () => {
    const graph = graphRef.current;
    if (!graph) return;
    const nodes = graph.getNodeData().map((node: any) => ({
      id: String(node.id),
      data: (node.data ?? {}) as Record<string, unknown>,
      style: (node.style ?? {}) as Record<string, unknown> & { x?: number; y?: number },
    }));
    const positions = positionsFromG6({ nodes, edges: [] }, allowedRef.current);
    callbacks.current.onPositions(positions);
    const guides = alignmentGuides(positions);
    setAlignGuides(guides.length > 0 ? guides : ["已对齐到网格"]);
  };

  const drop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const typeId = event.dataTransfer.getData("application/x-industrial-node") ||
      event.dataTransfer.getData("text/plain");
    if (!typeId) return;
    const graph = graphRef.current;
    const container = containerRef.current;
    if (!graph || !container) return;
    const rect = container.getBoundingClientRect();
    const point = graph.getCanvasByViewport([
      event.clientX - rect.left,
      event.clientY - rect.top,
    ]);
    callbacks.current.onDropNode(typeId, point[0], point[1]);
  };

  return (
    <div className="industrial-canvas-wrap">
      <div className="industrial-graph">
        <div
          ref={containerRef}
          className="industrial-graph-host"
          onDragOver={(event) => event.preventDefault()}
          onDrop={drop}
          data-testid="industrial-graph"
        />
        {menu && <div className="industrial-context-menu" style={{ left: menu.x, top: menu.y }}>
          {menu.type === "node" ? <>
            <button onClick={() => { onDuplicateNode?.(menu.id); setMenu(null); }}>复制节点</button>
            <button onClick={() => { onDeleteNodeById?.(menu.id); setMenu(null); }}>删除节点</button>
          </> : <>
            <button onClick={() => { onSelectEdge?.(menu.id); setMenu(null); }}>编辑连线</button>
            <button onClick={() => { onDeleteEdgeById?.(menu.id); setMenu(null); }}>删除连线</button>
          </>}
        </div>}
        {alignGuides.length > 0 && (
          <div className="industrial-align-guide" data-testid="align-guide">
            已对齐 {alignGuides.join(" · ")}
          </div>
        )}
        <div className="industrial-graph-hint">
          红色节点=最近运行失败 · Shift+点击多选 · Shift+拖拽框选 · Ctrl/⌘+A 全选 · 方向键微移 · 端口拖拽连线 · 滚轮缩放 · 空格/中键平移
          <button type="button" data-testid="designer-snap" onClick={snapToGrid}>对齐到网格</button>
        </div>
      </div>
    </div>
  );
}
