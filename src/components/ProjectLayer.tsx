import type { CSSProperties, ReactNode } from 'react';
import './ProjectLayer.css';

export type ProjectPhase = 'enter' | 'open' | 'leave';

export function ProjectLayer({
  phase,
  surface = '#101214',
  children,
}: {
  phase: ProjectPhase;
  surface?: string;
  children: ReactNode;
}) {
  return (
    <div
      className="project-layer"
      data-phase={phase}
      style={{ '--project-surface': surface } as CSSProperties}
    >
      <a id="project-portfolio-tab" className="project-tab" href="#/" aria-label="Back to portfolio">
        <span aria-hidden="true">← </span>
        Portfolio.
      </a>
      <div className="project-layer__body">{children}</div>
    </div>
  );
}
