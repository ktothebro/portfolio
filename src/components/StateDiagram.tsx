import {
  Background,
  BackgroundVariant,
  Controls,
  ReactFlow,
  ReactFlowProvider,
  useReactFlow,
  useStore,
  useViewport,
  type EdgeTypes,
  type NodeTypes,
} from '@xyflow/react';
import { useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type RefObject } from 'react';
import { buildFlow, type FlowColors } from '../affirm/buildFlow';
import type { LifecycleMachine, Selection } from '../affirm/types';
import { RoutedEdge } from './RoutedEdge';
import { StateNode } from './StateNode';

const nodeTypes: NodeTypes = {
  state: StateNode,
  spacer: function BoundsSpacer() {
    return null;
  },
};

const edgeTypes: EdgeTypes = {
  route: RoutedEdge,
};

const fallbackColors: FlowColors = {
  edge: '#9a9386',
  accent: '#e0c9a0',
  focus: '#f6edd9',
  quiet: '#6a655c',
};

function readColors(): FlowColors {
  if (typeof document === 'undefined') {
    return fallbackColors;
  }
  const style = getComputedStyle(document.documentElement);
  const read = (name: string, fallback: string) => style.getPropertyValue(name).trim() || fallback;
  return {
    edge: read('--color-edge', fallbackColors.edge),
    accent: read('--color-accent', fallbackColors.accent),
    focus: read('--color-focus', fallbackColors.focus),
    quiet: read('--color-edge-quiet', fallbackColors.quiet),
  };
}

function ViewportSync({ container }: { container: RefObject<HTMLDivElement | null> }) {
  const { fitView, getNodes } = useReactFlow();
  const reduced = useReducedMotion();

  useEffect(() => {
    const element = container.current;
    if (!element) {
      return;
    }
    let frame = 0;
    let lastWidth = element.clientWidth;
    let lastHeight = element.clientHeight;
    const fit = (animate: boolean) => {
      void fitView({
        nodes: getNodes().filter((node) => node.type === 'state'),
        padding: 0.12,
        duration: !animate || reduced ? 0 : 180,
        maxZoom: 1.12,
        minZoom: 0.5,
      });
    };
    frame = requestAnimationFrame(() => fit(false));
    const observer = new ResizeObserver(() => {
      const width = element.clientWidth;
      const height = element.clientHeight;
      if (width < 48 || height < 48) {
        return;
      }
      if (Math.abs(width - lastWidth) < 24 && Math.abs(height - lastHeight) < 24) {
        return;
      }
      lastWidth = width;
      lastHeight = height;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => fit(true));
    });
    observer.observe(element);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [container, fitView, getNodes, reduced]);

  return null;
}

function nodeIdFrom(target: EventTarget | null) {
  if (!(target instanceof Element)) {
    return null;
  }
  const node = target.closest('.react-flow__node');
  const id = node?.getAttribute('data-id');
  if (!id || id.endsWith('-bounds')) {
    return null;
  }
  return id;
}

function RunningCue() {
  const { x, y, zoom } = useViewport();
  const width = useStore((state) => state.width);
  const height = useStore((state) => state.height);
  const running = useStore((state) => state.nodeLookup.get('Running'));
  const pending = useStore((state) => state.nodeLookup.get('Pending'));
  const labelRef = useRef<HTMLParagraphElement>(null);
  const [place, setPlace] = useState<{ left: number; top: number } | null>(null);

  useLayoutEffect(() => {
    const label = labelRef.current;
    if (!label || !running || width < 48 || height < 48) {
      return;
    }
    const labelW = label.offsetWidth;
    const labelH = label.offsetHeight;
    const nodeX = running.position.x * zoom + x;
    const nodeY = running.position.y * zoom + y;
    const nodeW = (running.measured?.width ?? running.width ?? 136) * zoom;
    const arrowX = nodeX + nodeW / 2;
    let top = nodeY - labelH - 8;
    if (pending) {
      const pendingH = pending.measured?.height ?? pending.height ?? 68;
      const pendingBottom = pending.position.y * zoom + y + pendingH * zoom;
      top = Math.max(top, pendingBottom + 6);
    }
    top = Math.min(top, nodeY - labelH - 4);
    let left = arrowX + 12;
    const maxLeft = width - labelW - 8;
    if (left > maxLeft) left = Math.max(arrowX + 8, maxLeft);
    setPlace((current) => (current && current.left === left && current.top === top ? current : { left, top }));
  }, [height, pending, running, width, x, y, zoom]);

  return (
    <p
      ref={labelRef}
      className="diagram-cue"
      style={{ left: place?.left ?? 0, top: place?.top ?? 0, visibility: place ? 'visible' : 'hidden' }}
      aria-hidden="true"
    >
      Click to explore ↘
    </p>
  );
}

function DiagramCanvas({
  machine,
  selection,
  onSelect,
  frame,
  showCue,
}: {
  machine: LifecycleMachine;
  selection: Selection | null;
  onSelect: (selection: Selection | null) => void;
  frame: RefObject<HTMLDivElement | null>;
  showCue: boolean;
}) {
  const colors = useMemo(() => readColors(), []);
  const [pointerId, setPointerId] = useState<string | null>(null);
  const [focusId, setFocusId] = useState<string | null>(null);
  const hoverId = pointerId ?? focusId;
  const { nodes, edges } = useMemo(
    () => buildFlow(machine, selection, colors, hoverId, showCue),
    [machine, selection, colors, hoverId, showCue],
  );

  useEffect(() => {
    const root = frame.current;
    if (!root) {
      return;
    }
    const onFocusIn = (event: FocusEvent) => setFocusId(nodeIdFrom(event.target));
    const onFocusOut = (event: FocusEvent) => setFocusId(nodeIdFrom(event.relatedTarget));
    root.addEventListener('focusin', onFocusIn);
    root.addEventListener('focusout', onFocusOut);
    return () => {
      root.removeEventListener('focusin', onFocusIn);
      root.removeEventListener('focusout', onFocusOut);
    };
  }, [frame]);

  const choose = useCallback(
    (next: Selection) => {
      onSelect(next);
    },
    [onSelect],
  );

  return (
    <>
    <ReactFlow
      nodes={nodes}
      edges={edges}
      nodeTypes={nodeTypes}
      edgeTypes={edgeTypes}
      colorMode="dark"
      minZoom={0.55}
      maxZoom={1.65}
      nodesDraggable={false}
      nodesConnectable={false}
      elementsSelectable
      edgesReconnectable={false}
      nodesFocusable
      edgesFocusable
      elevateNodesOnSelect={false}
      elevateEdgesOnSelect={false}
      selectNodesOnDrag={false}
      selectionOnDrag={false}
      selectionKeyCode={null}
      multiSelectionKeyCode={null}
      deleteKeyCode={null}
      zoomOnScroll={false}
      zoomOnPinch
      zoomOnDoubleClick={false}
      panOnScroll={false}
      preventScrolling={false}
      panOnDrag
      autoPanOnNodeFocus
      onPaneClick={() => onSelect(null)}
      onNodeMouseEnter={(_, node) => {
        if (node.type === 'state') {
          setPointerId(node.id);
        }
      }}
      onNodeMouseLeave={() => setPointerId(null)}
      onNodeClick={(_, node) => {
        if (node.type !== 'state') {
          return;
        }
        choose({ kind: 'node', lifecycle: machine.id, id: node.id });
      }}
      onEdgeClick={(_, edge) => {
        choose({ kind: 'edge', lifecycle: machine.id, id: edge.id });
      }}
      onKeyDown={(event) => {
        if (event.key !== 'Enter' && event.key !== ' ') {
          return;
        }
        const target = event.target;
        if (!(target instanceof Element)) {
          return;
        }
        const node = target.closest('.react-flow__node');
        const edge = target.closest('.react-flow__edge');
        if (node) {
          const id = node.getAttribute('data-id');
          if (!id || id.endsWith('-bounds')) {
            return;
          }
          event.preventDefault();
          choose({ kind: 'node', lifecycle: machine.id, id });
          return;
        }
        if (edge) {
          const id = edge.getAttribute('data-id');
          if (!id) {
            return;
          }
          event.preventDefault();
          choose({ kind: 'edge', lifecycle: machine.id, id });
        }
      }}
      proOptions={{ hideAttribution: false }}
      aria-label={`${machine.title} diagram`}
    >
      <ViewportSync container={frame} />
      <Background
        id={`${machine.id}-grid`}
        variant={BackgroundVariant.Dots}
        gap={18}
        size={1.1}
        color="#2a3038"
      />
      <Controls
        showInteractive={false}
        position="top-right"
        aria-label={`${machine.title} viewport controls`}
      />
    </ReactFlow>
    {showCue ? <RunningCue /> : null}
    </>
  );
}

export function StateDiagram({
  machine,
  selection,
  onSelect,
  showCue = false,
}: {
  machine: LifecycleMachine;
  selection: Selection | null;
  onSelect: (selection: Selection | null) => void;
  showCue?: boolean;
}) {
  const frame = useRef<HTMLDivElement>(null);

  return (
    <ReactFlowProvider>
      <div ref={frame} className="diagram-frame" data-lifecycle={machine.id}>
        <DiagramCanvas
          machine={machine}
          selection={selection}
          onSelect={onSelect}
          frame={frame}
          showCue={showCue}
        />
      </div>
    </ReactFlowProvider>
  );
}
