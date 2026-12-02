import { useEffect, useMemo, useState } from 'react';
import {
  getScenario,
  stages,
  urgencyLabel,
  type ScenarioId,
  type Urgency,
} from '../maintenance/model';
import './MaintenanceFlowPage.css';

type Answers = {
  q1?: string;
  q2?: string;
};

export function MaintenanceFlowPage() {
  const [scenarioId, setScenarioId] = useState<ScenarioId>('faucet');
  const [stage, setStage] = useState(0);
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
    if (stage < 1) {
      return '';
    }
    return `${scenario.label}. Urgency is ${urgencyLabel[urgency]}. ${urgencyBecause}`;
  }, [firstChoice, scenario.label, stage, urgency, urgencyBecause]);

  useEffect(() => {
    const previous = document.title;
    document.title = 'MaintenanceFlow — Behind the Request';
    return () => {
      document.title = previous;
    };
  }, []);

  function chooseScenario(next: ScenarioId) {
    setScenarioId(next);
    setStage(0);
    setAnswers({});
  }

  function reset() {
    setStage(0);
    setAnswers({});
  }

  function chooseFirst(optionId: string) {
    setAnswers({ q1: optionId });
  }

  function chooseSecond(optionId: string) {
    setAnswers((current) => ({ q1: current.q1, q2: optionId }));
  }

  const continueDisabled =
    (stage === 1 && !answers.q1) || (stage === 2 && !answers.q2) || stage === stages.length - 1;

  return (
    <div className="maintenance-flow">
      <header className="mf-intro">
        <p className="mf-kicker">Applied AI</p>
        <h1>MaintenanceFlow</h1>
        <p className="mf-subtitle">Property maintenance coordination</p>
        <div className="mf-intro__grid">
          <section aria-labelledby="mf-problem">
            <h2 id="mf-problem">Problem</h2>
            <p>
              A maintenance request arrives as an unstructured resident message. A screenshot of
              that message cannot show how urgency, history, and the next action are decided.
            </p>
          </section>
          <section aria-labelledby="mf-solution">
            <h2 id="mf-solution">Proposed solution</h2>
            <p>
              MaintenanceFlow turns the report into extracted facts, a short follow-up, an urgency
              judgment, relevant property history, a recommended action, and a draft work order.
            </p>
          </section>
          <section aria-labelledby="mf-focus">
            <h2 id="mf-focus">Applied AI focus</h2>
            <p>
              The model structures the request and chooses the next question. The decision record
              stays explicit: each answer updates the urgency and the recommended action.
            </p>
          </section>
        </div>
      </header>

      <section className="mf-artifact" aria-labelledby="mf-artifact-title">
        <div className="mf-artifact__head">
          <div>
            <p className="mf-kicker">Interactive simulation</p>
            <h2 id="mf-artifact-title">Behind the Request — AI Decision Pipeline</h2>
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

        <ol className="mf-progress" aria-label="Pipeline progress">
          {stages.map((item, index) => (
            <li key={item.id} aria-current={index === stage ? 'step' : undefined}>
              <span>{index + 1}</span>
              {item.label}
            </li>
          ))}
        </ol>

        <p className="mf-live" aria-live="polite">
          {urgencyAnnouncement}
        </p>

        <div className="mf-board">
          <section className="mf-panel" aria-labelledby="mf-conversation">
            <h3 id="mf-conversation">Conversation</h3>
            <ol className="mf-transcript">
              <li>
                <span>Resident</span>
                <p>{scenario.report}</p>
              </li>
              {stage >= 1 ? (
                <li>
                  <span>Pipeline</span>
                  <p>I extracted the issue, location, and what the report says about spread.</p>
                  <p>{scenario.first.prompt}</p>
                </li>
              ) : null}
              {firstChoice ? (
                <li>
                  <span>Resident</span>
                  <p>{firstChoice.label}</p>
                </li>
              ) : null}
              {stage >= 2 && followUp ? (
                <li>
                  <span>Pipeline</span>
                  <p>{followUp.prompt}</p>
                </li>
              ) : null}
              {secondChoice ? (
                <li>
                  <span>Resident</span>
                  <p>{secondChoice.label}</p>
                </li>
              ) : null}
              {stage >= 3 ? (
                <li>
                  <span>Pipeline</span>
                  <p>Checking prior work at this location before recommending an action.</p>
                </li>
              ) : null}
              {stage >= 4 && outcome ? (
                <li>
                  <span>Pipeline</span>
                  <p>{outcome.action}</p>
                </li>
              ) : null}
              {stage >= 5 && outcome ? (
                <li>
                  <span>Pipeline</span>
                  <p>Draft work order assembled from the report, answers, and history.</p>
                </li>
              ) : null}
            </ol>
            {stage === 1 ? (
              <fieldset>
                <legend>{scenario.first.prompt}</legend>
                {scenario.first.options.map((option) => (
                  <label key={option.id}>
                    <input
                      type="radio"
                      name={`${scenario.id}-q1`}
                      checked={answers.q1 === option.id}
                      onChange={() => chooseFirst(option.id)}
                    />
                    {option.label}
                  </label>
                ))}
              </fieldset>
            ) : null}
            {stage === 2 && followUp ? (
              <fieldset>
                <legend>{followUp.prompt}</legend>
                {followUp.options.map((option) => (
                  <label key={option.id}>
                    <input
                      type="radio"
                      name={`${scenario.id}-q2`}
                      checked={answers.q2 === option.id}
                      onChange={() => chooseSecond(option.id)}
                    />
                    {option.label}
                  </label>
                ))}
              </fieldset>
            ) : null}
          </section>

          <div className="mf-side">
            <section className="mf-panel" aria-labelledby="mf-extracted">
              <h3 id="mf-extracted">Extracted information</h3>
              {stage < 1 ? (
                <p className="mf-empty">Available after the report is read.</p>
              ) : (
                <dl>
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
                  {stage >= 1 ? (
                    <div>
                      <dt>Urgency</dt>
                      <dd>
                        <strong className={`mf-urgency mf-urgency--${urgency}`}>
                          {urgencyLabel[urgency]}
                        </strong>
                        {urgencyBecause}
                      </dd>
                    </div>
                  ) : null}
                </dl>
              )}
            </section>

            <section className="mf-panel" aria-labelledby="mf-pipeline">
              <h3 id="mf-pipeline">Decision pipeline</h3>
              <ol className="mf-pipeline">
                {stages.map((item, index) => (
                  <li key={item.id} data-state={index < stage ? 'done' : index === stage ? 'now' : 'ahead'}>
                    <span>{item.label}</span>
                    {index === 2 && stage >= 1 ? <small>{urgencyLabel[urgency]}</small> : null}
                    {index === 4 && stage >= 4 && outcome ? <small>{outcome.action}</small> : null}
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </div>

        {stage >= 3 ? (
          <section className="mf-panel mf-span" aria-labelledby="mf-history">
            <h3 id="mf-history">Property history</h3>
            <ul>
              {scenario.history.map((item) => (
                <li key={item.when}>
                  <strong>{item.when}.</strong> {item.note}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {stage >= 4 && outcome ? (
          <section className="mf-panel mf-span" aria-labelledby="mf-action">
            <h3 id="mf-action">Recommended next action</h3>
            <p className="mf-action">{outcome.action}</p>
            <p>{outcome.rationale}</p>
          </section>
        ) : null}

        {stage >= 5 && outcome ? (
          <section className="mf-panel mf-span" aria-labelledby="mf-order">
            <h3 id="mf-order">Structured work order</h3>
            <dl className="mf-order">
              <div>
                <dt>Priority</dt>
                <dd>{urgencyLabel[urgency]}</dd>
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
          </section>
        ) : null}

        <div className="mf-controls">
          <button type="button" onClick={() => setStage((current) => Math.max(0, current - 1))} disabled={stage === 0}>
            Back
          </button>
          <button
            type="button"
            onClick={() => setStage((current) => Math.min(stages.length - 1, current + 1))}
            disabled={continueDisabled}
          >
            Continue
          </button>
        </div>
      </section>
    </div>
  );
}
