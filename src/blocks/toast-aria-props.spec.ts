import { describe, expect, it } from 'vitest';
import { toastAriaProps } from './toast-aria-props';

const polite = { role: 'status', 'aria-live': 'polite' } as const;

describe('toastAriaProps', () => {
  it('should announce an error as an alert', () => {
    expect(toastAriaProps({ type: 'error', ariaProps: polite })).toEqual({ role: 'alert', 'aria-live': 'assertive' });
  });

  it('should keep the attributes of the other toasts', () => {
    expect(toastAriaProps({ type: 'success', ariaProps: polite })).toEqual(polite);
  });
});
