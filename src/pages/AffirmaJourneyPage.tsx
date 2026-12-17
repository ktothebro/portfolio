import { useCallback, useEffect, useRef, useState } from 'react';
import '@xyflow/react/dist/style.css';
import { describeSelection } from '../affirm/lookup';
import { selectionsEqual } from '../affirm/selection';
import { sequenceMachine } from '../affirm/sequenceMachine';
import { stepMachine } from '../affirm/stepMachine';
import type { LifecycleMachine, Selection } from '../affirm/types';
import { ProjectContext } from '../components/ProjectContext';
import { StateDiagram } from '../components/StateDiagram';
import { StatePopover } from '../components/StatePopover';

const desktopQuery = '(min-width: 1100px)';

function useDesktopLayout() {
  const [desktop, setDesktop] = useState(() => window.matchMedia(desktopQuery).matches);

  useEffect(() => {
    const media = window.matchMedia(desktopQuery);
    const onChange = () => setDesktop(media.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  return desktop;
}

function DiagramPanel({
  machine,
  selection,
  onSelect,
  showCue,
}: {
  machine: LifecycleMachine;
  selection: Selection | null;
  onSelect: (selection: Selection | null) => void;
  showCue: boolean;
}) {
  return (
    <section
      className="panel"
      data-quiet={selection !== null && selection.lifecycle !== machine.id ? 'true' : 'false'}
      aria-labelledby={`${machine.id}-heading`}
    >
      <h2 id={`${machine.id}-heading`} className="panel__title">
        {machine.title}
      </h2>
      <div className="panel__stage">
        <StateDiagram machine={machine} selection={selection} onSelect={onSelect} showCue={showCue} />
      </div>
    </section>
  );
}

export function AffirmaJourneyPage() {
  const [selection, setSelection] = useState<Selection | null>(null);
  const [guideVisible, setGuideVisible] = useState(true);
  const [announcement, setAnnouncement] = useState('');
  const selectionRef = useRef<Selection | null>(null);
  const desktop = useDesktopLayout();

  const onSelect = useCallback((next: Selection | null) => {
    const current = selectionRef.current;
    const cleared = next !== null && selectionsEqual(current, next);
    const resolved = cleared ? null : next;
    if (selectionsEqual(current, resolved)) {
      return;
    }
    if (next?.kind === 'node') {
      setGuideVisible(false);
    }
    selectionRef.current = resolved;
    setSelection(resolved);
    setAnnouncement(describeSelection(resolved));
  }, []);

  useEffect(() => {
    const previous = document.title;
    document.title = 'AffirmaJourney — Interactive State Flow';
    return () => {
      document.title = previous;
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onSelect(null);
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!selectionRef.current) {
        return;
      }
      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }
      if (target.closest('.state-popover, .react-flow__node, .react-flow__edge')) {
        return;
      }
      onSelect(null);
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [onSelect]);

  return (
    <>
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </p>
      <main className="page">
        <ProjectContext />
        <div className="diagrams">
          {[sequenceMachine, stepMachine].map((machine) => (
            <DiagramPanel
              key={machine.id}
              machine={machine}
              selection={selection}
              onSelect={onSelect}
              showCue={guideVisible && machine.id === 'sequence'}
            />
          ))}
        </div>
        {selection ? <StatePopover selection={selection} onClose={() => onSelect(null)} sheet={!desktop} /> : null}
      </main>
    </>
  );
}
