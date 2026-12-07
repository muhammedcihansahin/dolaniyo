declare global {
  interface Window {
    DolaniyoAndroid?: {
      getAppVersion(): string;
    };
    __yilanAndroidBack?: () => boolean;
  }
}

export function isAndroidApp(): boolean {
  return (
    typeof window !== 'undefined' &&
    (Boolean(window.DolaniyoAndroid) || /DolaniyoAndroid/.test(navigator.userAgent))
  );
}

export function registerAndroidBackHandler(handler: () => boolean): void {
  window.__yilanAndroidBack = handler;
}
