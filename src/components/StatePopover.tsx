import { X } from 'lucide-react';
import { useId, useLayoutEffect, useRef, useState } from 'react';
import { getState, getTransition, incomingTransitions, outgoingTransitions } from '../affirm/lookup';
import type { CrossEffectId, Selection } from '../affirm/types';

const POPOVER_WIDTH = 320;
const VIEWPORT_GAP = 12;
const TOP_LIMIT = 64;

const effectNotes: Record<CrossEffectId, string> = {
  'client-response': 'Steps that are not already finished are cancelled.',
  'sequence-cancellation': 'Steps that are not already finished are cancelled.',
};

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function overlapArea(a: DOMRect, box: { top: number; left: number; width: number; height: number }) {
  const width = Math.max(0, Math.min(a.right, box.left + box.width) - Math.max(a.left, box.left));
  const height = Math.max(0, Math.min(a.bottom, box.top + box.height) - Math.max(a.top, box.top));
  return width * height;
}

function placeBeside(anchor: DOMRect, height: number, obstacles: DOMRect[], topLimit: number) {
  const width = Math.min(POPOVER_WIDTH, window.innerWidth - VIEWPORT_GAP * 2);
  const maxLeft = window.innerWidth - width - VIEWPORT_GAP;
  const maxTop = window.innerHeight - height - VIEWPORT_GAP;
  const raw = [
    { top: anchor.top, left: anchor.right + VIEWPORT_GAP },
    { top: anchor.top, left: anchor.left - width - VIEWPORT_GAP },
    { top: anchor.bottom + VIEWPORT_GAP, left: anchor.left },
    { top: anchor.top - height - VIEWPORT_GAP, left: anchor.left },
  ];
  let best = { top: topLimit, left: VIEWPORT_GAP, width, score: Number.POSITIVE_INFINITY };
  for (const candidate of raw) {
    const box = {
      top: clamp(candidate.top, topLimit, Math.max(topLimit, maxTop)),
      left: clamp(candidate.left, VIEWPORT_GAP, Math.max(VIEWPORT_GAP, maxLeft)),
      width,
      height,
    };
    const obstacleCost = obstacles.reduce((sum, obstacle) => sum + overlapArea(obstacle, box), 0);
    const anchorCost = overlapArea(anchor, box) * 4;
    const shiftCost = Math.abs(box.top - candidate.top) + Math.abs(box.left - candidate.left);
    const score = obstacleCost * 8 + anchorCost + shiftCost;
    if (score < best.score) {
      best = { top: box.top, left: box.left, width, score };
    }
  }
  return { top: best.top, left: best.left, width: best.width };
}

function relevantStateIds(selection: Selection) {
  if (selection.kind === 'edge') {
    const transition = getTransition(selection.lifecycle, selection.id);
    return new Set(transition ? [transition.id, transition.source, transition.target] : []);
  }
  const ids = new Set<string>([selection.id]);
  for (const transition of outgoingTransitions(selection.lifecycle, selection.id)) {
    ids.add(transition.id);
    ids.add(transition.target);
  }
  for (const transition of incomingTransitions(selection.lifecycle, selection.id)) {
    ids.add(transition.id);
    ids.add(transition.source);
  }
  return ids;
}

function anchorSelector(selection: Selection) {
  const stateId = selection.kind === 'node' ? selection.id : getTransition(selection.lifecycle, selection.id)?.target;
  if (!stateId) {
    return null;
  }
  return `.diagram-frame[data-lifecycle="${selection.lifecycle}"] .react-flow__node[data-id="${stateId}"]`;
}

function PopoverCopy({ selection, titleId }: { selection: Selection; titleId: string }) {
  if (selection.kind === 'edge') {
    const transition = getTransition(selection.lifecycle, selection.id);
    if (!transition) {
      return null;
    }
    const source = getState(selection.lifecycle, transition.source);
    const target = getState(selection.lifecycle, transition.target);
    return (
      <>
        <h3 id={titleId}>
          {source?.label ?? transition.source} to {target?.label ?? transition.target}
        </h3>
        <p>{transition.trigger}</p>
        <p>{transition.result}</p>
      </>
    );
  }

  const state = getState(selection.lifecycle, selection.id);
  if (!state) {
    return null;
  }
  const next = outgoingTransitions(selection.lifecycle, state.id);
  return (
    <>
      <h3 id={titleId}>{state.label}</h3>
      <p>{state.purpose}</p>
      {state.id === 'InProgress' ? <p>Automated work may be retried without leaving In progress.</p> : null}
      {next.length === 0 ? (
        <p>{state.terminalBehavior ?? 'Nothing else happens from here.'}</p>
      ) : (
        <ul>
          {next.map((transition) => {
            const target = getState(selection.lifecycle, transition.target);
            return (
              <li key={transition.id}>
                {transition.trigger} It becomes {target?.label ?? transition.target}.
              </li>
            );
          })}
        </ul>
      )}
      {[...new Set(state.effects.map((id) => effectNotes[id]))].map((note) => (
        <p key={note}>{note}</p>
      ))}
    </>
  );
}

export function StatePopover({
  selection,
  onClose,
  sheet,
}: {
  selection: Selection;
  onClose: () => void;
  sheet: boolean;
}) {
  const titleId = useId();
  const popoverRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState<{ top: number; left: number; width: number } | null>(null);

  useLayoutEffect(() => {
    if (sheet) {
      return;
    }
    const place = () => {
      const selector = anchorSelector(selection);
      const anchor = selector ? document.querySelector(selector) : null;
      const popover = popoverRef.current;
      const frame = anchor?.closest('.diagram-frame');
      if (!anchor || !popover || !frame) {
        return;
      }
      const tab = document.querySelector('.project-tab');
      const topLimit = Math.max(TOP_LIMIT, (tab?.getBoundingClientRect().bottom ?? 0) + 8);
      const keep = new Set(relevantStateIds(selection));
      const obstacles = [...frame.querySelectorAll<HTMLElement>('.react-flow__node, .react-flow__edge')].flatMap((element) => {
        const id = element.getAttribute('data-id');
        if (!id || !keep.has(id) || element === anchor) {
          return [];
        }
        return [element.getBoundingClientRect()];
      });
      setPosition(placeBeside(anchor.getBoundingClientRect(), popover.offsetHeight, obstacles, topLimit));
    };
    place();
    const late = window.setTimeout(place, 240);
    const scroller = document.querySelector('.project-layer__body');
    const frame = document.querySelector(`.diagram-frame[data-lifecycle="${selection.lifecycle}"]`);
    const observer = new ResizeObserver(place);
    if (frame) {
      observer.observe(frame);
    }
    scroller?.addEventListener('scroll', place, { passive: true });
    window.addEventListener('resize', place);
    return () => {
      window.clearTimeout(late);
      observer.disconnect();
      scroller?.removeEventListener('scroll', place);
      window.removeEventListener('resize', place);
    };
  }, [selection, sheet]);

  return (
    <div
      ref={popoverRef}
      className={sheet ? 'state-popover state-popover--sheet' : 'state-popover'}
      role="dialog"
      aria-labelledby={titleId}
      style={
        sheet
          ? undefined
          : position
            ? { top: position.top, left: position.left, width: position.width }
            : { visibility: 'hidden' }
      }
    >
      <div className="state-popover__bar">
        <p className="state-popover__eyebrow">
          {selection.lifecycle === 'sequence' ? 'Sequence status' : 'Step status'}
        </p>
        <button type="button" className="state-popover__close" onClick={onClose}>
          <X aria-hidden="true" />
          Close
        </button>
      </div>
      <div className="state-popover__body">
        <PopoverCopy selection={selection} titleId={titleId} />
      </div>
    </div>
  );
}
