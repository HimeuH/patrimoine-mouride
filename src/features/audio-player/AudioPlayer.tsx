import React, { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useAudioPlayer } from './useAudioPlayer';
import { formatDuration } from '@/utils';
import { AUDIO_PLAYBACK_SPEEDS } from '@/constants';
import Button from '@/components/ui/Button';
import { Spinner } from '@/components/ui/Loader';

interface Props {
  src: string;
}

export default function AudioPlayer({ src }: Props) {
  const { t } = useTranslation();
  const {
    play,
    pause,
    seek,
    setSpeed,
    setVolume,
    download,
    isPlaying,
    isLoading,
    isDownloaded,
    progress,
    duration,
    speed,
    volume,
    error,
  } = useAudioPlayer(src);

  const barRef = useRef<HTMLDivElement | null>(null);

  const onBarClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const el = barRef.current;
    if (!el || !duration) return;
    const rect = el.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    seek(ratio * duration);
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.code === 'Space') {
        event.preventDefault();
        isPlaying ? pause() : play();
      }
      if (event.code === 'ArrowRight') seek(progress + 5);
      if (event.code === 'ArrowLeft') seek(progress - 5);
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isPlaying, pause, play, progress, seek]);

  if (error) {
    return (
      <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
        {error || t('audio.error')}
      </p>
    );
  }

  if (isLoading) {
    return (
      <div className="flex items-center gap-3 rounded-xl border px-4 py-3 text-sm text-zinc-600">
        <Spinner size="sm" />
        <span>{t('audio.loading')}</span>
      </div>
    );
  }

  return (
    <div className="rounded-xl border p-4">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => (isPlaying ? pause() : play())}
          className="grid h-12 w-12 place-items-center rounded-full bg-murid-green text-lg text-white shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-murid-gold focus-visible:ring-offset-2"
          aria-label={isPlaying ? t('detail.pauseAudio') || 'Pause' : t('detail.playAudio') || 'Play'}
        >
          {isPlaying ? '❚❚' : '►'}
        </button>
        <div className="flex-1">
          <div
            ref={barRef}
            onClick={onBarClick}
            className="h-2 cursor-pointer rounded-full bg-zinc-200"
            role="slider"
            aria-label={t('audio.progress', { defaultValue: 'Audio progress' })}
            aria-valuemin={0}
            aria-valuemax={duration}
            aria-valuenow={progress}
          >
            <div
              className="h-2 rounded-full bg-murid-gold transition-[width]"
              style={{ width: duration ? `${Math.min(100, (progress / duration) * 100)}%` : '0%' }}
            />
          </div>
          <div className="mt-1 flex justify-between text-xs text-zinc-600">
            <span>{formatDuration(progress)}</span>
            <span>{formatDuration(duration)}</span>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
        <label className="flex items-center gap-2">
          {t('audio.speed')}:
          <select
            value={speed}
            onChange={(event) => setSpeed(Number(event.target.value) as any)}
            className="rounded border px-2 py-1"
          >
            {AUDIO_PLAYBACK_SPEEDS.map((s) => (
              <option key={s} value={s}>
                {s}x
              </option>
            ))}
          </select>
        </label>

        <label className="flex items-center gap-2">
          {t('audio.volume')}:
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            onChange={(event) => setVolume(Number(event.target.value))}
            aria-label={t('audio.volume') || 'Volume'}
          />
        </label>

        <Button
          type="button"
          variant={isDownloaded ? 'ghost' : 'outline'}
          size="sm"
          className="ml-auto"
          onClick={download}
          disabled={isDownloaded}
        >
          {isDownloaded ? '✓ ' : ''}
          {t('audio.download')}
        </Button>
      </div>
    </div>
  );
}
