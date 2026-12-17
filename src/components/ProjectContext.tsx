import './ProjectContext.css';

export function ProjectContext() {
  return (
    <div className="project-context">
      <header>
        <h1>AffirmaJourney</h1>
        <p className="project-context__subtitle">Enterprise Sales Automation Platform</p>
        <p className="project-context__role">Applied AI Engineering Intern · Affirma · Summer 2026</p>
        <p className="project-context__stack">ASP.NET Core · SQL Server · Azure · Microsoft Entra ID</p>
      </header>
      <section className="project-context__impact" aria-labelledby="aj-impact">
        <p id="aj-impact" className="project-context__stat">
          $50K+
        </p>
        <p className="project-context__stat-label">Annual licensing savings across my internship projects</p>
        <p>
          AffirmaJourney contributed to these savings by replacing third-party sales automation
          software with an internally developed platform.
        </p>
      </section>
      <section aria-labelledby="aj-challenge">
        <h2 id="aj-challenge">The Challenge</h2>
        <p>
          Affirma relied on third-party software to automate sales outreach. Replacing it required
          building an internal platform capable of coordinating scheduled actions while responding
          reliably to changing conditions.
        </p>
      </section>
      <section aria-labelledby="aj-contribution">
        <h2 id="aj-contribution">My Contribution</h2>
        <p>I designed and developed:</p>
        <ul className="project-context__points">
          <li>The scheduling engine</li>
          <li>The execution controls</li>
          <li>The backend architecture that coordinates automated outreach sequences and individual tasks</li>
        </ul>
      </section>
      <section aria-labelledby="aj-problem">
        <h2 id="aj-problem">The Engineering Problem</h2>
        <p className="project-context__question">
          What happens when a prospect responds halfway through an automated sales sequence?
        </p>
        <p>
          Every remaining follow-up must be cancelled without disrupting unrelated workflows. I
          modeled sequences and individual steps as interconnected state machines to manage these
          decisions explicitly.
        </p>
      </section>
    </div>
  );
}
