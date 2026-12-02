import { useCallback, useEffect, useRef, useState } from 'react';
import '@xyflow/react/dist/style.css';
import { describeSelection } from '../affirm/lookup';
import { selectionsEqual } from '../affirm/selection';
import { sequenceMachine } from '../affirm/sequenceMachine';
import { stepMachine } from '../affirm/stepMachine';
import type { LifecycleMachine, Selection } from '../affirm/types';
import { EditorialIntro } from '../components/EditorialIntro';
import { ProjectContext } from '../components/ProjectContext';
import { StateDiagram } from '../components/StateDiagram';
import { StateInspector } from '../components/StateInspector';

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
  replaced,
}: {
  machine: LifecycleMachine;
  selection: Selection | null;
  onSelect: (selection: Selection | null) => void;
  replaced: boolean;
}) {
  return (
    <section
      className="panel"
      data-replaced={replaced ? 'true' : 'false'}
      aria-labelledby={replaced ? 'inspector-heading' : `${machine.id}-heading`}
    >
      <div className="panel__bar" aria-hidden={replaced ? true : undefined}>
        <div>
          <p className="kicker">{machine.kicker}</p>
          <h2 id={`${machine.id}-heading`}>{machine.title}</h2>
        </div>
        <p className="panel__count">
          {machine.states.length} states
          <span aria-hidden="true"> · </span>
          {machine.transitions.length} transitions
        </p>
      </div>
      <p className="panel__summary" aria-hidden={replaced ? true : undefined}>
        {machine.summary}
      </p>
      <div className="panel__stage">
        <div className="panel__diagram" inert={replaced ? true : undefined}>
          <StateDiagram machine={machine} selection={selection} onSelect={onSelect} />
        </div>
        {replaced && selection ? (
          <div className="panel__detail">
            <StateInspector selection={selection} onSelect={onSelect} />
          </div>
        ) : null}
      </div>
      <p className="panel__hint">
        {replaced
          ? 'Close the details to show this diagram again. Its zoom and pan stay as you left them.'
          : 'Tab to a state or transition, then press Enter. Drag to pan. Escape or Close restores both diagrams.'}
      </p>
    </section>
  );
}

export function AffirmaJourneyPage() {
  const [selection, setSelection] = useState<Selection | null>(null);
  const [announcement, setAnnouncement] = useState('');
  const selectionRef = useRef<Selection | null>(null);
  const desktop = useDesktopLayout();

  const onSelect = useCallback((next: Selection | null) => {
    if (selectionsEqual(selectionRef.current, next)) {
      return;
    }
    selectionRef.current = next;
    setSelection(next);
    setAnnouncement(describeSelection(next));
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
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onSelect]);

  return (
    <>
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </p>
      <div className="mast">
        <p>AJ / State flow</p>
        <p>Sequence × Step</p>
      </div>
      <main className="page">
        <ProjectContext />
        <EditorialIntro />
        <div className="diagrams">
          {[sequenceMachine, stepMachine].map((machine) => (
            <DiagramPanel
              key={machine.id}
              machine={machine}
              selection={selection}
              onSelect={onSelect}
              replaced={desktop && selection !== null && selection.lifecycle !== machine.id}
            />
          ))}
        </div>
        {!desktop && selection ? (
          <>
            <button type="button" className="inspector-backdrop" aria-label="Close details" onClick={() => onSelect(null)} />
            <StateInspector selection={selection} onSelect={onSelect} presentation="sheet" />
          </>
        ) : null}
      </main>
    </>
  );
}
