import { useReducer } from 'react';
import { allowedEvents, initialState, next, stepOf, type Event, type State } from '../../lib/onboarding-machine';

const steps = ['Profile', 'Calendar', 'Plan', 'Checkout', 'Done'];

const copy: Record<State, { title: string; body: string }> = {
  profile: { title: 'Tell us about your business', body: 'Pre-filled from what we already know — just correct it.' },
  calendar: { title: 'Connect your calendar', body: 'So bookings land where you already work.' },
  plan: { title: 'Pick your plan', body: 'Starter or Growth. You can change later.' },
  checkout: { title: 'Checkout', body: 'Stripe runs inside the flow, as one state of the machine.' },
  paying: { title: 'Processing payment…', body: 'Back is disabled here on purpose: no double charges.' },
  declined: { title: 'Card declined', body: 'A normal transition, not an error screen: retry or go back.' },
  done: { title: "You're live", body: 'Activation complete.' },
};

const labels: Record<Event, string> = {
  NEXT: 'Continue',
  BACK: 'Back',
  PAY: 'Pay',
  PAYMENT_OK: 'Simulate: payment succeeds',
  PAYMENT_DECLINED: 'Simulate: card declined',
  RETRY: 'Try another card',
  RESTART: 'Start over',
};

export default function OnboardingWizard() {
  const [state, send] = useReducer(next, initialState);
  const current = stepOf(state);
  const events = allowedEvents(state);

  return (
    <div className="rounded-[18px] bg-paper p-6 text-ink md:p-8">
      <ol className="m-0 flex list-none flex-wrap gap-2 p-0 font-mono text-xs" aria-label="Onboarding steps">
        {steps.map((label, i) => {
          const n = i + 1;
          const status = n < current ? 'done' : n === current ? 'current' : 'todo';
          return (
            <li
              key={label}
              aria-current={status === 'current' ? 'step' : undefined}
              className={
                'rounded-full px-2.5 py-1.5 ' +
                (status === 'done' ? 'bg-ink text-paper' : status === 'current' ? 'bg-accent text-ink' : 'border border-stone-2')
              }
            >
              {n} {label}
            </li>
          );
        })}
      </ol>
      <div aria-live="polite" className="mt-6">
        <p className="m-0 text-[22px] font-semibold">{copy[state].title}</p>
        <p className="mt-1 mb-0 text-stone-1">{copy[state].body}</p>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        {events.map((e) => (
          <button
            key={e}
            type="button"
            onClick={() => send(e)}
            className={
              'h-11 cursor-pointer rounded-[10px] px-5 text-[15px] font-semibold ' +
              (e === 'BACK' ? 'border border-stone-3 bg-transparent text-ink' : 'border-0 bg-ink text-paper hover:bg-accent hover:text-ink')
            }
          >
            {labels[e]}
          </button>
        ))}
      </div>
      <p className="mt-6 mb-0 font-mono text-xs text-stone-1">
        state: <span className="text-ink">{state}</span> · allowed: {events.join(', ')}
      </p>
    </div>
  );
}
