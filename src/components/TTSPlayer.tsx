import React, { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Play, Pause, Square, Volume2, VolumeX } from 'lucide-react';
import { useTextToSpeech } from '@/hooks/useTextToSpeech';
import Button from '@/components/ui/Button';

interface Props {
    text: string;
    className?: string;
    autoPlay?: boolean;
    showControls?: boolean;
    variant?: 'minimal' | 'full';
}

export default function TTSPlayer({
    text,
    className = '',
    autoPlay = false,
    showControls = true,
    variant = 'full'
}: Props) {
    const { t } = useTranslation();
    const {
        isSupported,
        isSpeaking,
        isPaused,
        progress,
        speak,
        pause,
        resume,
        stop,
        seekToPercent
    } = useTextToSpeech();
    const [volume, setVolume] = useState(1);
    const [rate, setRate] = useState(0.9);
    const progressBarRef = useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        if (autoPlay && isSupported && text) {
            speak(text, { volume, rate });
        }
    }, [autoPlay, isSupported, text, speak, volume, rate]);

    const handlePlayPause = () => {
        if (isSpeaking && !isPaused) {
            pause();
        } else if (isPaused) {
            resume();
        } else {
            speak(text, { volume, rate });
        }
    };

    const handleStop = () => {
        stop();
    };

    const handleProgressClick = (event: React.MouseEvent<HTMLDivElement>) => {
        if (!progressBarRef.current || !progress.estimatedDuration) return;

        const rect = progressBarRef.current.getBoundingClientRect();
        const clickX = event.clientX - rect.left;
        const percentage = (clickX / rect.width) * 100;

        // If currently speaking, stop and restart from the clicked position
        if (isSpeaking) {
            stop();
            // Small delay to ensure stop is processed
            setTimeout(() => {
                seekToPercent(Math.max(0, Math.min(100, percentage)), true);
            }, 100);
        } else {
            seekToPercent(Math.max(0, Math.min(100, percentage)));
        }
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    if (!isSupported) {
        return (
            <div className={`text-center p-4 bg-yellow-50 border border-yellow-200 rounded-lg ${className}`}>
                <VolumeX className="mx-auto h-8 w-8 text-yellow-600 mb-2" />
                <p className="text-sm text-yellow-800">
                    {t('tts.notSupported')}
                </p>
            </div>
        );
    }

    if (variant === 'minimal') {
        return (
            <Button
                onClick={handlePlayPause}
                variant="outline"
                size="sm"
                className={`inline-flex items-center gap-2 ${className}`}
                disabled={!text.trim()}
            >
                {isSpeaking && !isPaused ? (
                    <Pause className="h-4 w-4" />
                ) : (
                    <Play className="h-4 w-4" />
                )}
                {t('tts.readAloud')}
            </Button>
        );
    }

    return (
        <div className={`bg-white border border-gray-200 rounded-lg p-4 shadow-sm ${className}`}>
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <Volume2 className="h-5 w-5 text-gray-600" />
                    <span className="text-sm font-medium text-gray-700">
                        {t('tts.audioDescription')}
                    </span>
                </div>

                {isSpeaking && (
                    <div className="flex items-center gap-1">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-xs text-gray-500">{t('tts.speaking')}</span>
                    </div>
                )}
            </div>

            {/* Progress Bar */}
            {(isSpeaking || progress.progress > 0) && (
                <div className="mb-4">
                    <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                        <span>{formatTime(progress.timeElapsed)}</span>
                        <span className="text-center">
                            {progress.totalWords > 0 && (
                                `${progress.currentWordIndex + 1} / ${progress.totalWords} words`
                            )}
                        </span>
                        <span>{formatTime(progress.estimatedDuration)}</span>
                    </div>
                    <div
                        ref={progressBarRef}
                        className="w-full h-2 bg-gray-200 rounded-full overflow-hidden transition-all duration-200 cursor-pointer hover:bg-gray-300"
                        onClick={handleProgressClick}
                        title={isSpeaking ? 'Click to seek (will restart from position)' : 'Click to seek to position'}
                    >
                        <div
                            className="h-full bg-murid-green rounded-full transition-all duration-200"
                            style={{ width: `${Math.max(0, Math.min(100, progress.progress))}%` }}
                        />
                    </div>
                </div>
            )}

            {/* Main Controls */}
            <div className="flex items-center justify-center gap-3 mb-4">
                <Button
                    onClick={handlePlayPause}
                    variant="primary"
                    size="sm"
                    className="flex items-center gap-2 px-6"
                    disabled={!text.trim()}
                >
                    {isSpeaking && !isPaused ? (
                        <Pause className="h-4 w-4" />
                    ) : (
                        <Play className="h-4 w-4" />
                    )}
                    {isSpeaking && !isPaused ? t('tts.pause') : t('tts.play')}
                </Button>

                {isSpeaking && (
                    <Button
                        onClick={handleStop}
                        variant="outline"
                        size="sm"
                        className="flex items-center gap-2"
                    >
                        <Square className="h-4 w-4" />
                        {t('tts.stop')}
                    </Button>
                )}
            </div>

            {showControls && (
                <div className="space-y-3">
                    <div className="flex items-center gap-3">
                        <label className="text-xs text-gray-600 w-16">
                            {t('tts.speed')}
                        </label>
                        <input
                            type="range"
                            min="0.5"
                            max="2"
                            step="0.1"
                            value={rate}
                            onChange={(e) => setRate(parseFloat(e.target.value))}
                            className="flex-1 h-2 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-murid-green"
                        />
                        <span className="text-xs text-gray-500 w-12">{rate}x</span>
                    </div>

                    <div className="flex items-center gap-3">
                        <label className="text-xs text-gray-600 w-16">
                            {t('tts.volume')}
                        </label>
                        <input
                            type="range"
                            min="0"
                            max="1"
                            step="0.1"
                            value={volume}
                            onChange={(e) => setVolume(parseFloat(e.target.value))}
                            className="flex-1 h-2 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-murid-green"
                        />
                        <span className="text-xs text-gray-500 w-12">{Math.round(volume * 100)}%</span>
                    </div>
                </div>
            )}
        </div>
    );
}