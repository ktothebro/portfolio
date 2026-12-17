import { useEffect } from 'react';
import './HomePage.css';

export function HomePage() {
  useEffect(() => {
    document.title = 'Kai Brown — Software Engineer';
  }, []);

  return (
    <div className="home">
      <header className="home-mast">
        <nav className="home-mast__nav" aria-label="Primary">
          <a href="#work">Selected Work</a>
          <a href="#/affirmajourney">AffirmaJourney</a>
          <a href="#/maintenanceflow">MaintenanceFlow</a>
        </nav>
      </header>

      <main>
        <section className="spread" aria-labelledby="opening-heading">
          <h1 id="opening-heading" className="spread__name">
            <span className="spread__line">Kai</span>
            <span className="spread__line">
              Brown<span className="spread__mark">.</span>
            </span>
          </h1>
          <p className="spread__intro">
            I'm a Cornell computer science student building backend systems and applied AI
            products that automate complex workflows and solve real-world business problems.
          </p>
          <div className="spread__aside">
            <p className="spread__role">Software Engineer.</p>
            <ul className="spread__areas">
              <li>Backend Systems</li>
              <li>Applied AI</li>
              <li>Product Engineering</li>
            </ul>
            <a className="spread__next" href="#work">
              Selected Work
              <span aria-hidden="true"> ↓</span>
            </a>
          </div>
          <nav className="spread__links" aria-label="Professional links">
            <ul>
              <li>
                <a href={`${import.meta.env.BASE_URL}Kai-Brown-Resume.pdf`} target="_blank" rel="noopener noreferrer">
                  Résumé
                  <span aria-hidden="true"> ↗</span>
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/kai-r-brown/" target="_blank" rel="noopener noreferrer">
                  LinkedIn
                  <span aria-hidden="true"> ↗</span>
                </a>
              </li>
              <li>
                <a href="mailto:ktothebro@gmail.com">
                  Contact Me
                  <span aria-hidden="true"> ↗</span>
                </a>
              </li>
            </ul>
          </nav>
        </section>

        <section className="work" id="work" aria-labelledby="work-heading">
          <div className="work__inner">
            <header className="work__header">
              <h2 id="work-heading">Selected Work</h2>
            </header>
            <div className="work__layout">
              <a className="preview preview--affirm" href="#/affirmajourney">
                <p className="preview__kicker">Backend systems</p>
                <h3 id="affirm-heading">AffirmaJourney</h3>
                <p className="preview__summary">
                  I built an enterprise sales automation platform that replaced third-party sequencing
                  software and automated multistep outreach workflows.
                </p>
                <div className="preview__evidence">
                  <div className="flow" aria-hidden="true">
                    <span className="flow__move">
                      <span className="flow__chip">Pending</span>
                      <span className="flow__arrow">→</span>
                    </span>
                    <span className="flow__move">
                      <span className="flow__chip flow__run">Running</span>
                      <span className="flow__arrow">→</span>
                    </span>
                    <span className="flow__chip">Finished</span>
                  </div>
                </div>
                <span className="preview__open">Explore project</span>
              </a>

              <a className="preview preview--maint" href="#/maintenanceflow">
                <p className="preview__kicker">Applied AI</p>
                <h3 id="maint-heading">MaintenanceFlow</h3>
                <p className="preview__summary">
                  An AI-powered maintenance coordination platform that transforms resident reports into
                  structured, prioritized work orders.
                </p>
                <div className="preview__evidence">
                  <div className="chat">
                    <p className="chat__line chat__line--in">
                      <span className="chat__who">Resident</span>
                      The heater is short-cycling.
                    </p>
                    <p className="chat__line chat__line--out">
                      <span className="chat__who">Flow</span>
                      Logged. Checking the last service record.
                    </p>
                  </div>
                </div>
                <span className="preview__open">Explore project</span>
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
