import type { Toast } from 'react-hot-toast/headless';

export const toastAriaProps = ({ type, ariaProps }: Pick<Toast, 'type' | 'ariaProps'>): Toast['ariaProps'] =>
  type === 'error' ? { role: 'alert', 'aria-live': 'assertive' } : ariaProps;
