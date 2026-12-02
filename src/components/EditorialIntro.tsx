import { sequenceMachine } from '../affirm/sequenceMachine';
import { stepMachine } from '../affirm/stepMachine';

export function EditorialIntro() {
  return (
    <header className="intro">
      <p className="kicker">AffirmaJourney</p>
      <h2>Interactive state flow</h2>
      <p className="lede">Explore how automated sequences and individual steps coordinate execution.</p>
      <dl className="meta">
        <div>
          <dt>Sequence status</dt>
          <dd>
            {sequenceMachine.states.length} states · {sequenceMachine.transitions.length} transitions
          </dd>
        </div>
        <div>
          <dt>Step status</dt>
          <dd>
            {stepMachine.states.length} states · {stepMachine.transitions.length} transitions
          </dd>
        </div>
        <div>
          <dt>Model</dt>
          <dd>Read-only · not a live execution</dd>
        </div>
      </dl>
    </header>
  );
}
