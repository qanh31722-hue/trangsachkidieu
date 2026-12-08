export type AppShakeKind = 'celebrate' | 'error';

export const APP_SHAKE_EVENT = 'app-gentle-screen-shake';

export function triggerAppScreenShake(kind: AppShakeKind = 'celebrate'): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent<AppShakeKind>(APP_SHAKE_EVENT, { detail: kind }));
}
