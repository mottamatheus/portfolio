import { describe, expect, it } from 'vitest';
import { allowedEvents, initialState, next, stepOf, type Event, type State } from '../../src/lib/onboarding-machine';

const run = (events: Event[], from: State = initialState) => events.reduce(next, from);

describe('onboarding machine', () => {
  it('walks the happy path to done', () => {
    expect(run(['NEXT', 'NEXT', 'NEXT', 'PAY', 'PAYMENT_OK'])).toBe('done');
  });
  it('blocks BACK while a payment is in flight', () => {
    expect(next('paying', 'BACK')).toBe('paying');
    expect(allowedEvents('paying')).not.toContain('BACK');
  });
  it('turns a declined card into a retry, not a dead end', () => {
    const declined = run(['NEXT', 'NEXT', 'NEXT', 'PAY', 'PAYMENT_DECLINED']);
    expect(declined).toBe('declined');
    expect(next(declined, 'RETRY')).toBe('checkout');
  });
  it('ignores events that are not allowed', () => {
    expect(next('profile', 'PAY')).toBe('profile');
  });
  it('maps every state to one of five visible steps', () => {
    for (const s of ['profile', 'calendar', 'plan', 'checkout', 'paying', 'declined', 'done'] as State[]) {
      expect(stepOf(s)).toBeGreaterThanOrEqual(1);
      expect(stepOf(s)).toBeLessThanOrEqual(5);
    }
  });
});
