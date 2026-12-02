import { useEffect, useRef, useState } from 'react';
import { ProjectLayer, type ProjectPhase } from './components/ProjectLayer';
import { AffirmaJourneyPage } from './pages/AffirmaJourneyPage';
import { HomePage } from './pages/HomePage';

type Route = 'home' | 'affirmajourney';

const PEEL_MS = 400;

function routeFromHash(): Route {
  const raw = window.location.hash.replace(/^#/, '');
  const path = raw.startsWith('/') ? raw : `/${raw}`;
  const normalized = path.replace(/\/+$/, '') || '/';
  if (normalized === '/affirmajourney') {
    return 'affirmajourney';
  }
  return 'home';
}

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function App() {
  const initialRoute = routeFromHash();
  const [route, setRoute] = useState<Route>(initialRoute);
  const [project, setProject] = useState<Exclude<Route, 'home'> | null>(
    initialRoute === 'home' ? null : initialRoute,
  );
  const [phase, setPhase] = useState<ProjectPhase>(initialRoute === 'home' ? 'open' : 'enter');
  const projectRef = useRef(project);
  const openedRef = useRef(initialRoute !== 'home');
  const focusedRef = useRef(false);

  projectRef.current = project;

  useEffect(() => {
    const onHashChange = () => setRoute(routeFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.body.classList.add('route-home');
    return () => document.body.classList.remove('route-home');
  }, []);

  useEffect(() => {
    const reduced = prefersReducedMotion();

    if (route !== 'home') {
      setProject(route);
      if (reduced) {
        setPhase('open');
        return;
      }
      setPhase('enter');
      let second = 0;
      const first = requestAnimationFrame(() => {
        second = requestAnimationFrame(() => setPhase('open'));
      });
      return () => {
        cancelAnimationFrame(first);
        cancelAnimationFrame(second);
      };
    }

    if (!projectRef.current) {
      return;
    }
    if (reduced) {
      setProject(null);
      return;
    }
    setPhase('leave');
    const timer = window.setTimeout(() => setProject(null), PEEL_MS);
    return () => window.clearTimeout(timer);
  }, [route]);

  useEffect(() => {
    if (!project) {
      return;
    }
    const y = window.scrollY;
    const { body } = document;
    body.style.position = 'fixed';
    body.style.top = `-${y}px`;
    body.style.left = '0';
    body.style.right = '0';
    body.style.width = '100%';
    return () => {
      body.style.position = '';
      body.style.top = '';
      body.style.left = '';
      body.style.right = '';
      body.style.width = '';
      window.scrollTo(0, y);
    };
  }, [project]);

  useEffect(() => {
    if (!project) {
      focusedRef.current = false;
      if (!openedRef.current) {
        return;
      }
      document.querySelector<HTMLElement>('a.preview--affirm')?.focus();
      return;
    }
    openedRef.current = true;
    if (phase === 'open' && !focusedRef.current) {
      focusedRef.current = true;
      document.getElementById('project-portfolio-tab')?.focus();
    }
  }, [phase, project]);

  return (
    <>
      <div className="home-underlay" inert={project ? true : undefined}>
        <HomePage />
      </div>
      {project === 'affirmajourney' ? (
        <ProjectLayer phase={phase}>
          <AffirmaJourneyPage />
        </ProjectLayer>
      ) : null}
    </>
  );
}
