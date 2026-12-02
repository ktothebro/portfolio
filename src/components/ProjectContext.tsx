import './ProjectContext.css';

export function ProjectContext() {
  return (
    <div className="project-context">
      <header>
        <p className="kicker">Project</p>
        <h1>AffirmaJourney</h1>
        <p className="project-context__subtitle">Enterprise Sales Automation Platform</p>
        <p className="project-context__lede">
          An internal platform designed to replace third-party sales sequencing software and
          automate multistep outreach workflows.
        </p>
        <dl className="project-context__facts">
          <div>
            <dt>Role</dt>
            <dd>Applied AI Engineering Intern · Affirma · Summer 2026</dd>
          </div>
          <div>
            <dt>Focus</dt>
            <dd>Backend Systems · Workflow Orchestration</dd>
          </div>
        </dl>
      </header>
      <section aria-labelledby="narrative-heading">
        <h2 id="narrative-heading">Engineering narrative</h2>
        <div className="project-context__narrative">
          <article>
            <h3>The Challenge</h3>
            <p>Replacing third-party sales sequencing software with an internal solution.</p>
          </article>
          <article>
            <h3>My Contributions</h3>
            <p>Backend workflow orchestration, scheduling, and sequence execution management.</p>
          </article>
          <article>
            <h3>Engineering Decisions</h3>
            <p>
              Explicit state transitions, execution controls, and reliable coordination between
              sequences and their individual steps.
            </p>
          </article>
        </div>
        <p className="project-context__bridge">
          Those decisions are visible in the sequence and step lifecycles below.
        </p>
      </section>
    </div>
  );
}
