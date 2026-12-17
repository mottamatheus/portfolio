/**
 * Simplified version of the Aura onboarding machine, used by the case-study demo.
 * Every allowed move is listed in `transitions`; anything else is ignored.
 */
export type State = 'profile' | 'calendar' | 'plan' | 'checkout' | 'paying' | 'declined' | 'done';
export type Event = 'NEXT' | 'BACK' | 'PAY' | 'PAYMENT_OK' | 'PAYMENT_DECLINED' | 'RETRY' | 'RESTART';

export const transitions: Record<State, Partial<Record<Event, State>>> = {
  profile: { NEXT: 'calendar' },
  calendar: { NEXT: 'plan', BACK: 'profile' },
  plan: { NEXT: 'checkout', BACK: 'calendar' },
  checkout: { PAY: 'paying', BACK: 'plan' },
  // No BACK while a payment is in flight: the edge case a pile of booleans gets wrong.
  paying: { PAYMENT_OK: 'done', PAYMENT_DECLINED: 'declined' },
  declined: { RETRY: 'checkout', BACK: 'plan' },
  done: { RESTART: 'profile' },
};

export const initialState: State = 'profile';

export function next(state: State, event: Event): State {
  return transitions[state][event] ?? state;
}

export function allowedEvents(state: State): Event[] {
  return Object.keys(transitions[state]) as Event[];
}

/** Which of the five visible steps a state belongs to (1-based). */
export function stepOf(state: State): number {
  return { profile: 1, calendar: 2, plan: 3, checkout: 4, paying: 4, declined: 4, done: 5 }[state];
}
