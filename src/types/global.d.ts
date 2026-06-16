declare module 'html5-qrcode';
declare module 'virtual:pwa-register' {
  export function registerSW(options?: { immediate?: boolean }): (() => void) | undefined;
}
declare module 'scheduler/tracing';
declare module 'howler' {
  type EventHandler = (soundId: number, message?: unknown) => void;

  export interface HowlOptions {
    src: string[];
    html5?: boolean;
    preload?: boolean;
    rate?: number;
    volume?: number;
    onload?: () => void;
    onloaderror?: EventHandler;
    onplay?: (soundId: number) => void;
    onpause?: (soundId: number) => void;
    onstop?: (soundId: number) => void;
    onend?: (soundId: number) => void;
    onplayerror?: EventHandler;
  }

  export class Howl {
    constructor(options: HowlOptions);
    play(soundId?: number): number;
    pause(soundId?: number): this;
    stop(soundId?: number): this;
    unload(): void;
    duration(soundId?: number): number;
    seek(seek?: number, soundId?: number): number;
    rate(rate?: number, soundId?: number): number;
    volume(volume?: number, soundId?: number): number;
  }
}
