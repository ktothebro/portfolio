import type { CSSProperties, ReactNode } from 'react';
import './ProjectLayer.css';

export type ProjectPhase = 'enter' | 'open' | 'leave';

export function ProjectLayer({
  phase,
  surface = '#101214',
  scheme = 'dark',
  ink,
  children,
}: {
  phase: ProjectPhase;
  surface?: string;
  scheme?: 'dark' | 'light';
  ink?: string;
  children: ReactNode;
}) {
  return (
    <div
      className="project-layer"
      data-phase={phase}
      data-scheme={scheme}
      style={
        {
          '--project-surface': surface,
          ...(ink ? { '--project-ink': ink } : {}),
        } as CSSProperties
      }
    >
      <a id="project-portfolio-tab" className="project-tab" href="#/" aria-label="Back to portfolio">
        <span aria-hidden="true">← </span>
        Portfolio.
      </a>
      <div className="project-layer__body">{children}</div>
    </div>
  );
}
