import { storage } from '../storage';

export type OrientationMode = 'auto' | 'landscape';
export type HapticKind = 'tap' | 'kill' | 'death' | 'blackHole';

declare global {
  interface Window {
    DolaniyoAndroid?: {
      getAppVersion(): string;
      shareRoom?(url: string, code: string): void;
      setOrientation?(mode: OrientationMode): void;
      vibrate?(kind: HapticKind): void;
    };
    __yilanAndroidBack?: () => boolean;
    __yilanOpenRoom?: (code: string) => void;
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

export function registerAndroidOpenRoomHandler(handler: (code: string) => void): void {
  window.__yilanOpenRoom = handler;
}

export function shareAndroidRoom(url: string, code: string): boolean {
  const fn = window.DolaniyoAndroid?.shareRoom;
  if (!fn) return false;
  fn.call(window.DolaniyoAndroid, url, code);
  return true;
}

export function setAndroidOrientation(mode: OrientationMode): void {
  window.DolaniyoAndroid?.setOrientation?.(mode);
}

export function vibrateAndroid(kind: HapticKind): void {
  if (storage.get('haptics') === '0') return;
  window.DolaniyoAndroid?.vibrate?.(kind);
}
