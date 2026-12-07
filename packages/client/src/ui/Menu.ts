import {
  GAME_NAME,
  GAME_VERSION,
  MAX_BOTS,
  NICK_MAX_CHARS,
  ROOM_MAX_CHARS,
  SPEED_SCALE_MAX,
  SPEED_SCALE_MIN,
  clampBotCount,
  clampSpeedScale,
} from '@yilan/shared';
import { onLangChange, t, type MessageKey } from '../i18n';
import { isTouch, onTouchChange } from '../input/device';
import type { RoomInfo } from '../net/NetGame';
import {
  isAndroidApp,
  setAndroidOrientation,
  shareAndroidRoom,
  vibrateAndroid,
  type OrientationMode,
} from '../platform/android';
import { storage } from '../storage';

// Cihan.io biraz daha sık (%50), Dolan.io ve Yılan.io %25'er ihtimalle çıkar
const LOGO_WORDS = ['Cihan', 'Cihan', 'Dolan', 'Yılan'];

const DESKTOP_TIPS: MessageKey[] = [
  'menu.tip.boost',
  'menu.tip.steer',
  'menu.tip.rooms',
  'menu.tip.avoid',
  'menu.tip.cost',
  'menu.tip.keys',
  'menu.tip.escape',
  'menu.tip.speedKeys',
  'menu.tip.fullscreen',
  'menu.tip.blackHole',
  'menu.tip.minimap',
];
const TOUCH_TIPS: MessageKey[] = [
  'menu.tip.touchSteer',
  'menu.tip.touchBoost',
  'menu.tip.rooms',
  'menu.tip.avoid',
  'menu.tip.cost',
  'menu.tip.touchExit',
  'menu.tip.fullscreen',
  'menu.tip.blackHole',
];
const TIP_INTERVAL_MS = 5000;
export const DEFAULT_BOTS = 20;

export interface MenuHandlers {
  play(nickInput: string): void;
  /** Bot sürgüsü değişti (çevrimdışı oyuna anında uygulanır, oda kurarken de kullanılır). */
  botsChanged(count: number): void;
  /** Oyun hızı sürgüsü değişti (çarpan, 1 = varsayılan); bot sürgüsü gibi uygulanır. */
  speedChanged(scale: number): void;
  createRoom(bots: number, speed: number): void;
  /** Kullanıcının yazdığı ham kod; doğrulama çağıranda. */
  joinRoom(rawCode: string): void;
  leaveRoom(): void;
  /** Odayı kuranın oda hızı sürgüsü (çarpan, 0.5–5). */
  roomSpeed(scale: number): void;
}

/** Ana menü: logo, takma ad + Oyna, bot sayısı, oda kur/katıl veya odadaysa oda bilgisi. */
export class Menu {
  private readonly root = document.getElementById('menu')!;
  private readonly form = document.getElementById('play-form') as HTMLFormElement;
  private readonly nick = document.getElementById('nick') as HTMLInputElement;
  private readonly playBtn = document.getElementById('play-btn') as HTMLButtonElement;
  private readonly tip = document.getElementById('tip')!;
  private readonly logoMain = document.querySelector('#menu .logo-main')!;
  private readonly lastScore = document.getElementById('last-score')!;
  private readonly status = document.getElementById('menu-status')!;

  private readonly setupPanel = document.getElementById('setup-panel')!;
  private readonly bots = document.getElementById('bots') as HTMLInputElement;
  private readonly botsValue = document.getElementById('bots-value')!;
  private readonly speed = document.getElementById('speed') as HTMLInputElement;
  private readonly speedValue = document.getElementById('speed-value')!;
  private readonly androidSettings = document.getElementById('android-settings')!;
  private readonly orientationBtn = document.getElementById('orientation-btn') as HTMLButtonElement;
  private readonly hapticsBtn = document.getElementById('haptics-btn') as HTMLButtonElement;
  private readonly createBtn = document.getElementById('room-create') as HTMLButtonElement;
  private readonly joinForm = document.getElementById('join-form') as HTMLFormElement;
  private readonly codeInput = document.getElementById('room-code-input') as HTMLInputElement;
  private readonly joinBtn = document.getElementById('join-btn') as HTMLButtonElement;
  private readonly offlineNote = document.getElementById('offline-note')!;

  private readonly roomPanel = document.getElementById('room-panel')!;
  private readonly roomCode = document.getElementById('room-code')!;
  private readonly roomMeta = document.getElementById('room-meta')!;
  private readonly roomLink = document.getElementById('room-link') as HTMLInputElement;
  private readonly copyBtn = document.getElementById('room-copy') as HTMLButtonElement;
  private readonly shareBtn = document.getElementById('room-share') as HTMLButtonElement;
  private readonly leaveBtn = document.getElementById('room-leave') as HTMLButtonElement;
  private readonly roomSpeedRow = document.getElementById('room-speed-row')!;
  private readonly roomSpeed = document.getElementById('room-speed') as HTMLInputElement;
  private readonly roomSpeedValue = document.getElementById('room-speed-value')!;

  private tips = DESKTOP_TIPS;
  private tipIndex = 0;
  private tipTimer = 0;
  private copiedTimer = 0;
  private lastScoreValue: number | null = null;
  private room: RoomInfo | null = null;
  private statusKey: MessageKey | null = null;
  private statusParams: Record<string, string> | undefined;
  private statusIsError = false;
  private busy = false;
  private online = typeof navigator === 'undefined' ? true : navigator.onLine;
  private orientationMode: OrientationMode =
    storage.get('orientation') === 'landscape' ? 'landscape' : 'auto';
  private hapticsEnabled = storage.get('haptics') !== '0';

  constructor(handlers: MenuHandlers) {
    document.getElementById('app-version')!.textContent = `v${GAME_VERSION}`;
    this.nick.maxLength = NICK_MAX_CHARS + 1 + ROOM_MAX_CHARS;
    this.nick.value = storage.get('nick') ?? '';
    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      storage.set('nick', this.nick.value);
      handlers.play(this.nick.value);
    });

    this.bots.max = String(MAX_BOTS);
    const saved = Number(storage.get('bots') ?? DEFAULT_BOTS);
    this.bots.value = String(clampBotCount(Number.isFinite(saved) ? saved : DEFAULT_BOTS));
    this.botsValue.textContent = this.bots.value;
    this.bots.addEventListener('input', () => {
      this.botsValue.textContent = this.bots.value;
      storage.set('bots', this.bots.value);
      handlers.botsChanged(this.botCount);
    });

    // Sürgü yüzde cinsinden: 100 = varsayılan hız
    this.speed.min = String(Math.round(SPEED_SCALE_MIN * 100));
    this.speed.max = String(Math.round(SPEED_SCALE_MAX * 100));
    const savedSpeed = Number(storage.get('speed') ?? 100);
    this.speed.value = String(Math.round(clampSpeedScale(savedSpeed / 100) * 100));
    this.speed.addEventListener('input', () => {
      this.renderSpeed();
      storage.set('speed', this.speed.value);
      handlers.speedChanged(this.speedScale);
    });

    const android = isAndroidApp();
    this.androidSettings.hidden = !android;
    if (android) {
      setAndroidOrientation(this.orientationMode);
      this.orientationBtn.addEventListener('click', () => {
        this.orientationMode = this.orientationMode === 'auto' ? 'landscape' : 'auto';
        storage.set('orientation', this.orientationMode);
        setAndroidOrientation(this.orientationMode);
        this.renderAndroidSettings();
        vibrateAndroid('tap');
      });
      this.hapticsBtn.addEventListener('click', () => {
        this.hapticsEnabled = !this.hapticsEnabled;
        storage.set('haptics', this.hapticsEnabled ? '1' : '0');
        this.renderAndroidSettings();
        if (this.hapticsEnabled) vibrateAndroid('tap');
      });
    }

    this.roomSpeed.min = this.speed.min;
    this.roomSpeed.max = this.speed.max;
    this.roomSpeed.addEventListener('input', () => {
      this.roomSpeedValue.textContent = speedLabel(Number(this.roomSpeed.value) / 100);
      handlers.roomSpeed(clampSpeedScale(Number(this.roomSpeed.value) / 100));
    });

    this.createBtn.addEventListener('click', () =>
      handlers.createRoom(this.botCount, this.speedScale),
    );
    this.joinForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handlers.joinRoom(this.codeInput.value);
    });
    this.leaveBtn.addEventListener('click', () => handlers.leaveRoom());
    this.copyBtn.addEventListener('click', () => this.copyLink());
    this.shareBtn.hidden = !(android || typeof navigator.share === 'function');
    this.shareBtn.addEventListener('click', () => void this.shareLink());
    this.roomLink.addEventListener('focus', () => this.roomLink.select());
    window.addEventListener('online', () => this.setOnline(true));
    window.addEventListener('offline', () => this.setOnline(false));
    this.syncControls();

    onLangChange(() => {
      this.nick.placeholder = t('menu.nickPlaceholder');
      this.playBtn.textContent = t('menu.play');
      document.getElementById('settings-title')!.textContent = t('menu.settings');
      document.getElementById('bots-label')!.textContent = t('menu.bots');
      document.getElementById('speed-label')!.textContent = t('menu.speed');
      document.getElementById('room-speed-label')!.textContent = t('menu.roomSpeed');
      this.renderSpeed();
      this.renderAndroidSettings();
      document.getElementById('friends-title')!.textContent = t('menu.friends');
      document.getElementById('room-label')!.textContent = t('menu.room');
      this.createBtn.textContent = t('menu.createRoom');
      this.codeInput.placeholder = t('menu.roomCodePlaceholder');
      this.joinBtn.textContent = t('menu.joinRoom');
      this.offlineNote.textContent = t('menu.offlineNote');
      this.copyBtn.textContent = t('menu.copyLink');
      this.shareBtn.textContent = t('menu.shareLink');
      this.leaveBtn.textContent = t('menu.leaveRoom');
      document.title = t('doc.title');
      this.renderTip();
      this.renderLastScore();
      this.renderRoom();
      this.renderStatus();
    });
    onTouchChange((touch) => {
      const tips = touch ? TOUCH_TIPS : DESKTOP_TIPS;
      // Tam ekran ipucu yalnızca düğme varsa (iPhone Safari'de yok)
      this.tips = document.getElementById('fs-btn')!.hidden
        ? tips.filter((k) => k !== 'menu.tip.fullscreen')
        : tips;
      this.tipIndex = 0;
      this.renderTip();
    });
  }

  get botCount(): number {
    return clampBotCount(Number(this.bots.value));
  }

  get speedScale(): number {
    return clampSpeedScale(Number(this.speed.value) / 100);
  }

  /** Oyun içinde tuşla değişen hız sürgüye ve kayıtlı ayara da yansır. */
  setSpeedScale(v: number): void {
    this.speed.value = String(Math.round(clampSpeedScale(v) * 100));
    storage.set('speed', this.speed.value);
    this.renderSpeed();
  }

  show(lastScore: number | null): void {
    // Şakacı logo: menü her açıldığında rastgele biri
    this.logoMain.textContent = LOGO_WORDS[Math.floor(Math.random() * LOGO_WORDS.length)]!;
    this.lastScoreValue = lastScore;
    this.renderLastScore();
    this.root.hidden = false;
    this.root.classList.remove('fade-out');
    // Dokunmatikte odaklamak sanal klavyeyi açıp menüyü kapatırdı
    if (!isTouch()) this.nick.focus({ preventScroll: true });
    window.clearInterval(this.tipTimer);
    this.tipTimer = window.setInterval(() => {
      this.tipIndex = (this.tipIndex + 1) % this.tips.length;
      this.renderTip();
    }, TIP_INTERVAL_MS);
  }

  hide(): void {
    window.clearInterval(this.tipTimer);
    this.nick.blur();
    this.root.hidden = true;
  }

  /** Odadaysa oda bilgisini, değilse bot ayarı + oda kur/katıl panelini gösterir. */
  setRoom(room: RoomInfo | null): void {
    this.room = room;
    this.renderRoom();
  }

  /** Bağlanırken düğmeleri kilitler. */
  setBusy(busy: boolean): void {
    this.busy = busy;
    this.syncControls();
    if (busy) this.setStatus('menu.connecting', false);
  }

  private setOnline(online: boolean): void {
    this.online = online;
    this.syncControls();
    if (online && this.statusKey === 'error.offline') {
      this.setStatus(null);
    }
  }

  private syncControls(): void {
    const roomDisabled = this.busy || !this.online;
    this.createBtn.disabled = roomDisabled;
    this.joinBtn.disabled = roomDisabled;
    this.codeInput.disabled = roomDisabled;
    this.playBtn.disabled = this.busy;
    this.leaveBtn.disabled = this.busy;
    this.offlineNote.hidden = this.online;
  }

  /** `params`: metindeki yer tutucular (ör. bağlantı hatasının ayrıntısı). */
  setStatus(key: MessageKey | null, isError = true, params?: Record<string, string>): void {
    this.statusKey = key;
    this.statusParams = params;
    this.statusIsError = isError;
    this.renderStatus();
  }

  private renderRoom(): void {
    const room = this.room;
    this.setupPanel.hidden = room !== null;
    this.roomPanel.hidden = room === null;
    if (!room) return;
    this.roomCode.textContent = room.code;
    this.roomMeta.textContent = t('menu.roomMeta', {
      people: room.people,
      bots: room.bots,
      speed: Math.round(room.speed * 100) / 100,
    });
    this.roomLink.value = roomLink(room);
    // Oda hızını menüden yalnızca kuran ayarlar (oyunda H/Y/R tuşları da var)
    this.roomSpeedRow.hidden = !room.hosting;
    // Sürüklerken gelen yanıt sürgüyü geri oynatmasın
    if (document.activeElement !== this.roomSpeed) {
      this.roomSpeed.value = String(Math.round(room.speed * 100));
    }
    this.roomSpeedValue.textContent = speedLabel(room.speed);
    document.getElementById('room-hint')!.textContent = t(
      room.hosting ? 'menu.roomHintHost' : 'menu.roomHint',
    );
  }

  private renderSpeed(): void {
    this.speedValue.textContent = speedLabel(this.speedScale);
  }

  private renderAndroidSettings(): void {
    if (this.androidSettings.hidden) return;
    this.orientationBtn.textContent = t(
      this.orientationMode === 'landscape' ? 'menu.orientationLandscape' : 'menu.orientationAuto',
    );
    this.orientationBtn.classList.toggle('off', this.orientationMode === 'auto');
    this.hapticsBtn.textContent = t(this.hapticsEnabled ? 'menu.hapticsOn' : 'menu.hapticsOff');
    this.hapticsBtn.classList.toggle('off', !this.hapticsEnabled);
  }

  private renderStatus(): void {
    this.status.textContent = this.statusKey ? t(this.statusKey, this.statusParams) : '';
    this.status.classList.toggle('error', this.statusIsError);
  }

  private async shareLink(): Promise<void> {
    if (!this.room) return;
    const url = this.roomLink.value;
    const code = this.room.code;
    if (shareAndroidRoom(url, code)) return;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: GAME_NAME,
          text: t('menu.shareText', { code }),
          url,
        });
      } catch {
        // Kullanıcı paylaşım penceresini kapattı
      }
    }
  }

  private async copyLink(): Promise<void> {
    const text = this.roomLink.value;
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      // Panoya yazma yalnızca güvenli bağlamda (https/localhost) var; eski yönteme düş
      this.roomLink.focus();
      this.roomLink.select();
      ok = document.execCommand('copy');
    }
    if (!ok) return;
    this.copyBtn.textContent = t('menu.copied');
    window.clearTimeout(this.copiedTimer);
    this.copiedTimer = window.setTimeout(() => {
      this.copyBtn.textContent = t('menu.copyLink');
    }, 1500);
  }

  private renderTip(): void {
    this.tip.classList.remove('tip-in');
    void this.tip.offsetWidth; // animasyonu yeniden başlat
    this.tip.textContent = t(this.tips[this.tipIndex]!);
    this.tip.classList.add('tip-in');
  }

  private renderLastScore(): void {
    const v = this.lastScoreValue;
    this.lastScore.textContent = v !== null ? t('menu.lastScore', { score: v }) : '';
  }
}

/** Hız çarpanı yazısı: 1.5 → "1.5x", 2 → "2x". */
function speedLabel(scale: number): string {
  return t('menu.speedValue', { value: String(Math.round(scale * 100) / 100) });
}

/**
 * Oyunun herkese açık adresi (GitHub Pages; main'e her push'ta güncellenir). Derlemede
 * `VITE_PUBLIC_URL` ile değiştirilebilir.
 */
const PUBLIC_URL =
  (import.meta.env.VITE_PUBLIC_URL as string | undefined) ||
  'https://muhammedcihansahin.github.io/dolaniyo/';

/** localhost, Android WebViewAssetLoader ya da yerel ağ adresi (192.168.x.x vb.): dışarıdan açılmaz. */
function isPrivateHost(host: string): boolean {
  if (!host || host === 'appassets.androidplatform.net') return true;
  if (host === 'localhost' || host === '127.0.0.1' || host === '[::1]') return true;
  if (host.endsWith('.local')) return true;
  const m = /^(\d+)\.(\d+)\.\d+\.\d+$/.exec(host);
  if (!m) return false;
  const a = Number(m[1]);
  const b = Number(m[2]);
  return a === 10 || a === 127 || (a === 192 && b === 168) || (a === 172 && b >= 16 && b <= 31);
}

/**
 * Arkadaşlara gönderilecek bağlantı. Odalar iki tarayıcı arasında doğrudan çalıştığı için
 * arkadaşın oyunu hangi adresten açtığı fark etmez. Oyun bu bilgisayarda yerelden
 * (Oyna.exe / npm run dev) ya da Android uygulamasından açıldıysa herkese açık adres verilir.
 */
export function roomLink(room: RoomInfo): string {
  const usePublic = isAndroidApp() || isPrivateHost(location.hostname);
  const url = new URL(usePublic ? PUBLIC_URL : location.href);
  url.search = '';
  url.hash = '';
  url.searchParams.set('oda', room.code);
  return url.toString();
}
