import { useEffect, useMemo, useState } from 'react';
import {
  getScenario,
  urgencyLabel,
  type ScenarioId,
  type Urgency,
} from '../maintenance/model';
import './MaintenanceFlowPage.css';

type Answers = {
  q1?: string;
  q2?: string;
};

type Phase = 'ask-first' | 'ask-second' | 'done';

const statusCopy: Record<Phase, string> = {
  'ask-first': 'Gathering information',
  'ask-second': 'Assessing urgency',
  done: 'Work order ready',
};

export function MaintenanceFlowPage() {
  const [scenarioId, setScenarioId] = useState<ScenarioId>('faucet');
  const [phase, setPhase] = useState<Phase>('ask-first');
  const [answers, setAnswers] = useState<Answers>({});

  const scenario = getScenario(scenarioId);
  const firstChoice = scenario.first.options.find((option) => option.id === answers.q1);
  const followUp = answers.q1 ? scenario.followUps[answers.q1] : undefined;
  const secondChoice = followUp?.options.find((option) => option.id === answers.q2);
  const outcome = answers.q2 ? scenario.outcomes[answers.q2] : undefined;

  const urgency: Urgency = secondChoice?.urgency ?? firstChoice?.urgency ?? scenario.preliminary;
  const urgencyBecause =
    secondChoice?.because ?? firstChoice?.because ?? scenario.preliminaryBecause;

  const urgencyAnnouncement = useMemo(() => {
    if (phase === 'ask-first') {
      return `${scenario.label}. ${scenario.first.prompt}`;
    }
    if (phase === 'ask-second' && followUp) {
      return followUp.prompt;
    }
    if (phase === 'done' && outcome) {
      return `${outcome.action} Urgency is ${urgencyLabel[urgency]}. ${urgencyBecause}`;
    }
    return '';
  }, [followUp, outcome, phase, scenario.first.prompt, scenario.label, urgency, urgencyBecause]);

  useEffect(() => {
    const previous = document.title;
    document.title = 'MaintenanceFlow — AI-Powered Property Maintenance Coordination';
    return () => {
      document.title = previous;
    };
  }, []);

  function chooseScenario(next: ScenarioId) {
    setScenarioId(next);
    setPhase('ask-first');
    setAnswers({});
  }

  function reset() {
    setPhase('ask-first');
    setAnswers({});
  }

  function chooseFirst(optionId: string) {
    if (phase !== 'ask-first') {
      return;
    }
    if (!scenario.first.options.some((option) => option.id === optionId)) {
      return;
    }
    setAnswers({ q1: optionId });
    setPhase('ask-second');
  }

  function chooseSecond(optionId: string) {
    if (phase !== 'ask-second' || !followUp) {
      return;
    }
    if (!followUp.options.some((option) => option.id === optionId)) {
      return;
    }
    setAnswers((current) => (current.q2 ? current : { q1: current.q1, q2: optionId }));
    setPhase('done');
  }

  function back() {
    if (phase === 'done') {
      setAnswers((current) => ({ q1: current.q1 }));
      setPhase('ask-second');
      return;
    }
    if (phase === 'ask-second') {
      setAnswers({});
      setPhase('ask-first');
    }
  }

  return (
    <div className="maintenance-flow">
      <div className="mf-wrap">
      <header className="mf-intro">
        <h1>MaintenanceFlow</h1>
        <p className="mf-subtitle">AI-Powered Property Maintenance Coordination</p>
        <p className="mf-role">Digital Business Strategy · Cornell University · Fall 2026</p>
        <p className="mf-stack">Applied AI · Product Strategy · Workflow Design · Interactive Prototyping</p>
      </header>

      <section className="mf-story" aria-labelledby="mf-problem">
        <h2 id="mf-problem">The Problem</h2>
        <div className="mf-copy">
          <p>
            <span className="mf-lead">Imagine waking up to a broken heater in the middle of winter.</span>
            You submit a maintenance request, receive no immediate response, and have no idea when
            someone will arrive.
          </p>
          <p>
            Meanwhile, your property manager is dealing with incomplete maintenance reports, competing
            requests, and vendor availability.
          </p>
          <p>Both sides are waiting for information the other needs.</p>
        </div>
      </section>
      </div>

      <section className="mf-band" aria-labelledby="mf-opportunity">
        <div className="mf-wrap">
        <h2 id="mf-opportunity">The Opportunity</h2>
        <div className="mf-band__row">
          <div>
            <p className="mf-stat">3.3</p>
            <p className="mf-stat-label">Maintenance requests per unit annually</p>
          </div>
          <div className="mf-copy">
            <p>
              A 2026 Hemlane analysis of over 193,000 maintenance requests found that properties
              averaged 3.3 requests per unit in 2024.
            </p>
            <p>
              For a property manager overseeing 100 units, that represents approximately{' '}
              <strong>330 maintenance requests</strong> every year.
            </p>
            <p>
              We identified property managers overseeing <strong>50–500 residential units</strong> as
              our initial target market. These businesses experience recurring coordination challenges
              but may lack the specialized maintenance infrastructure of larger operators.
            </p>
          </div>
        </div>
        </div>
      </section>

      <div className="mf-wrap">
      <section className="mf-story" aria-labelledby="mf-solution">
        <h2 id="mf-solution">Our Solution</h2>
        <div className="mf-copy">
          <p>
            MaintenanceFlow transforms unstructured resident reports into actionable work orders. It
            gathers missing information, assesses urgency, retrieves property history, and recommends
            next steps.
          </p>
          <p>
            Consider a resident reporting a broken heater for the third time that winter. Each
            individual repair might appear routine, but together they reveal a recurring problem.
          </p>
          <p>
            We designed MaintenanceFlow to preserve property-specific maintenance histories, helping
            managers recognize patterns and evaluate whether another repair makes financial sense.
          </p>
          <p>
            We also identified opportunities to integrate with existing platforms such as Buildium and
            AppFolio, allowing property managers to retain their existing workflows.
          </p>
        </div>
      </section>

      <section className="mf-story" aria-labelledby="mf-case">
        <h2 id="mf-case">The Business Case</h2>
        <p className="mf-question">Is automation enough to justify adoption?</p>
        <div className="mf-compare">
          <div>
            <p className="mf-stat">$1.50</p>
            <p className="mf-stat-label">Proposed monthly subscription per unit</p>
          </div>
          <div>
            <p className="mf-stat mf-stat--sienna">$1.49</p>
            <p className="mf-stat-label">Estimated monthly administrative savings per unit</p>
          </div>
        </div>
        <p>
          Our financial analysis challenged an early assumption. Administrative time savings alone
          would barely cover the proposed subscription price.
        </p>
        <p>
          To justify adoption, MaintenanceFlow would also need to reduce unnecessary vendor visits,
          improve documentation, and identify recurring maintenance problems earlier.
        </p>
      </section>

      <section className="mf-story" aria-labelledby="mf-contribution">
        <h2 id="mf-contribution">My Contribution</h2>
        <div className="mf-copy">
          <p>
            I contributed to the product strategy, market analysis, and development of
            MaintenanceFlow&apos;s value proposition.
          </p>
          <p>
            I also developed an interactive simulation demonstrating how AI could interpret
            maintenance requests, gather missing information, and support maintenance decisions.
          </p>
        </div>
      </section>

      <section className="mf-story" aria-labelledby="mf-ai">
        <h2 id="mf-ai">The AI Challenge</h2>
        <p className="mf-question mf-question--lead">
          How does an AI system distinguish a routine maintenance request from an emergency?
        </p>
        <p>A dripping faucet and a burst pipe might both begin with the same message.</p>
        <blockquote className="mf-quote">
          <p>There&apos;s water leaking in my apartment.</p>
        </blockquote>
        <p>The difference lies in the information gathered next.</p>
        <p>
          Our proposed system uses targeted follow-up questions and property history to recommend an
          appropriate response. Property managers retain responsibility for consequential decisions,
          including emergency classifications, vendor assignments, and repair approvals.
        </p>
      </section>

      <section className="mf-artifact" aria-labelledby="mf-artifact-title">
        <div className="mf-artifact__head">
          <div>
            <h2 id="mf-artifact-title">Behind the Request</h2>
          </div>
          <button type="button" className="mf-text-button" onClick={reset}>
            Reset
          </button>
        </div>
        <p className="mf-note">
          Scripted scenarios, not a live resident or manager product. Answers are fixed so the
          pipeline can be inspected step by step.
        </p>

        <div className="mf-scenarios" role="group" aria-label="Maintenance scenarios">
          {(['faucet', 'heater', 'emergency'] as const).map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={scenarioId === id}
              onClick={() => chooseScenario(id)}
            >
              {getScenario(id).label}
            </button>
          ))}
        </div>

        <p className="mf-live" aria-live="polite">
          {urgencyAnnouncement}
        </p>

        <div className="mf-board">
          <section className="mf-panel mf-conversation" aria-labelledby="mf-conversation">
            <h3 id="mf-conversation">Conversation</h3>
            <ol className="mf-transcript">
              <li data-speaker="resident">
                <span>Resident</span>
                <p>{scenario.report}</p>
              </li>
              <li data-speaker="flow">
                <span>MaintenanceFlow</span>
                <p>I extracted the issue, location, and what the report says about spread.</p>
                <p id={phase === 'ask-first' ? 'mf-active-question' : undefined}>{scenario.first.prompt}</p>
              </li>
              {firstChoice ? (
                <li data-speaker="resident">
                  <span>Resident</span>
                  <p>{firstChoice.label}</p>
                </li>
              ) : null}
              {phase !== 'ask-first' && followUp ? (
                <li data-speaker="flow">
                  <span>MaintenanceFlow</span>
                  <p id={phase === 'ask-second' ? 'mf-active-question' : undefined}>{followUp.prompt}</p>
                </li>
              ) : null}
              {secondChoice ? (
                <li data-speaker="resident">
                  <span>Resident</span>
                  <p>{secondChoice.label}</p>
                </li>
              ) : null}
              {phase === 'done' ? (
                <li data-speaker="flow">
                  <span>MaintenanceFlow</span>
                  <p>Checking prior work at this location before recommending an action.</p>
                </li>
              ) : null}
            </ol>
            {phase === 'ask-first' ? (
              <div className="mf-answers" role="group" aria-labelledby="mf-active-question">
                {scenario.first.options.map((option) => (
                  <button key={option.id} type="button" className="mf-answer" onClick={() => chooseFirst(option.id)}>
                    {option.label}
                  </button>
                ))}
              </div>
            ) : null}
            {phase === 'ask-second' && followUp ? (
              <div className="mf-answers" role="group" aria-labelledby="mf-active-question">
                {followUp.options.map((option) => (
                  <button key={option.id} type="button" className="mf-answer" onClick={() => chooseSecond(option.id)}>
                    {option.label}
                  </button>
                ))}
              </div>
            ) : null}
            {phase === 'done' && outcome ? (
              <>
                <div className="mf-result">
                  <h3 id="mf-action">Recommended next action</h3>
                  <p className="mf-action">{outcome.action}</p>
                  <p>{outcome.rationale}</p>
                </div>
                <div className="mf-result mf-result--order">
                  <h3 id="mf-order">Draft work order</h3>
                  <dl className="mf-order">
                    <div>
                      <dt>Priority</dt>
                      <dd className={`mf-urgency mf-urgency--${urgency}`}>{urgencyLabel[urgency]}</dd>
                    </div>
                    <div>
                      <dt>Trade</dt>
                      <dd>{outcome.order.trade}</dd>
                    </div>
                    <div>
                      <dt>Location</dt>
                      <dd>{outcome.order.location}</dd>
                    </div>
                    <div>
                      <dt>Summary</dt>
                      <dd>{outcome.order.summary}</dd>
                    </div>
                    <div>
                      <dt>Resident guidance</dt>
                      <dd>{outcome.order.guidance}</dd>
                    </div>
                    <div>
                      <dt>History used</dt>
                      <dd>{scenario.history.map((item) => item.note).join(' ')}</dd>
                    </div>
                  </dl>
                </div>
              </>
            ) : null}
          </section>

          <div className="mf-side">
            <p className="mf-status">
              <span className="mf-status__dot" aria-hidden="true" />
              {statusCopy[phase]}
            </p>
            <section className="mf-panel" aria-labelledby="mf-extracted">
              <h3 id="mf-extracted">Extracted information</h3>
              <dl className="mf-facts">
                {scenario.extracted.map((fact) => (
                  <div key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
                {firstChoice ? (
                  <div>
                    <dt>Follow-up</dt>
                    <dd>{firstChoice.label}</dd>
                  </div>
                ) : null}
                {secondChoice ? (
                  <div>
                    <dt>Second answer</dt>
                    <dd>{secondChoice.label}</dd>
                  </div>
                ) : null}
                <div>
                  <dt>Urgency</dt>
                  <dd>
                    <strong className={`mf-urgency mf-urgency--${urgency}`}>{urgencyLabel[urgency]}</strong>
                    <span className="mf-because">{urgencyBecause}</span>
                  </dd>
                </div>
                {phase === 'done' ? (
                  <div>
                    <dt>Property history</dt>
                    <dd>
                      {scenario.history.map((item) => (
                        <span key={item.when} className="mf-history">
                          <strong>{item.when}.</strong> {item.note}
                        </span>
                      ))}
                    </dd>
                  </div>
                ) : null}
              </dl>
            </section>
          </div>
        </div>

        <div className="mf-controls">
          <button type="button" onClick={back} disabled={phase === 'ask-first'}>
            Back
          </button>
        </div>
      </section>

      <section className="mf-story" aria-labelledby="mf-learned">
        <h2 id="mf-learned">What I Learned</h2>
        <div className="mf-copy">
          <p>
            Developing MaintenanceFlow challenged my assumption that automating a repetitive process
            inherently creates a compelling product.
          </p>
          <p>
            Our financial analysis shifted my attention toward the broader value of the system,
            including identifying recurring failures, preserving property knowledge, and improving
            maintenance decisions.
          </p>
        </div>
        <p className="mf-close">
          I learned to evaluate AI features through the operational and financial outcomes they
          could deliver to customers.
        </p>
      </section>
      </div>
    </div>
  );
}
