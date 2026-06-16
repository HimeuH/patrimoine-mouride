import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

interface TTSOptions {
    voice?: SpeechSynthesisVoice;
    rate?: number;
    pitch?: number;
    volume?: number;
}

interface TTSProgress {
    currentWordIndex: number;
    totalWords: number;
    currentSentenceIndex: number;
    totalSentences: number;
    progress: number; // 0-100
    timeElapsed: number; // in seconds
    estimatedDuration: number; // in seconds
}

export function useTextToSpeech() {
    const { i18n } = useTranslation();
    const [isSupported, setIsSupported] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
    const [progress, setProgress] = useState<TTSProgress>({
        currentWordIndex: 0,
        totalWords: 0,
        currentSentenceIndex: 0,
        totalSentences: 0,
        progress: 0,
        timeElapsed: 0,
        estimatedDuration: 0
    });

    const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
    const textRef = useRef<string>('');
    const wordsRef = useRef<string[]>([]);
    const sentencesRef = useRef<string[]>([]);
    const startTimeRef = useRef<number>(0);
    const intervalRef = useRef<number | null>(null);
    const optionsRef = useRef<TTSOptions>({});

    const currentLanguage = i18n.language;

    useEffect(() => {
        const supported = 'speechSynthesis' in window;
        setIsSupported(supported);

        if (supported) {
            const loadVoices = () => {
                const availableVoices = speechSynthesis.getVoices();
                setVoices(availableVoices);
            };

            loadVoices();
            speechSynthesis.addEventListener('voiceschanged', loadVoices);

            return () => {
                speechSynthesis.removeEventListener('voiceschanged', loadVoices);
                if (intervalRef.current) {
                    window.clearInterval(intervalRef.current);
                }
            };
        }
    }, []);

    const getPreferredVoice = useCallback((language: string): SpeechSynthesisVoice | undefined => {
        const languageMap: Record<string, string[]> = {
            'fr': ['fr-FR', 'fr-CA', 'fr'],
            'en': ['en-US', 'en-GB', 'en-AU', 'en'],
            'wo': ['wo', 'fr-SN', 'fr-FR']
        };

        const preferredLangs = languageMap[language] || [language];

        for (const lang of preferredLangs) {
            const voice = voices.find(v =>
                v.lang.toLowerCase().startsWith(lang.toLowerCase()) ||
                v.lang.toLowerCase().includes(lang.toLowerCase())
            );
            if (voice) return voice;
        }

        return voices[0];
    }, [voices]);

    const parseText = useCallback((text: string) => {
        // Split into sentences
        const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
        // Split into words
        const words = text.split(/\s+/).filter(w => w.trim().length > 0);

        return { sentences, words };
    }, []);

    const estimateDuration = useCallback((text: string, rate: number = 0.9) => {
        // Rough estimation: average reading speed is ~200 words per minute
        // Adjust for speech rate
        const words = text.split(/\s+/).length;
        const baseWPM = 200;
        const adjustedWPM = baseWPM * rate;
        return (words / adjustedWPM) * 60; // Convert to seconds
    }, []);

    const updateProgress = useCallback(() => {
        if (!startTimeRef.current || !textRef.current) return;

        const timeElapsed = (Date.now() - startTimeRef.current) / 1000;
        const estimatedDuration = estimateDuration(textRef.current, optionsRef.current.rate || 0.9);

        // More conservative progress calculation to avoid overshooting
        const progressPercent = Math.min((timeElapsed / estimatedDuration) * 100, 95); // Cap at 95% until complete

        // Estimate current word based on time with smoother progression
        const totalWords = wordsRef.current.length;
        const currentWordIndex = Math.floor((progressPercent / 100) * totalWords);

        // Estimate current sentence
        const totalSentences = sentencesRef.current.length;
        const currentSentenceIndex = Math.floor((progressPercent / 100) * totalSentences);

        setProgress({
            currentWordIndex: Math.min(currentWordIndex, totalWords - 1),
            totalWords,
            currentSentenceIndex: Math.min(currentSentenceIndex, totalSentences - 1),
            totalSentences,
            progress: progressPercent,
            timeElapsed,
            estimatedDuration
        });
    }, [estimateDuration]);

    const startProgressTracking = useCallback(() => {
        if (intervalRef.current) {
            window.clearInterval(intervalRef.current);
        }

        startTimeRef.current = Date.now();

        // Initialize progress with current text data
        if (textRef.current) {
            const { sentences, words } = parseText(textRef.current);
            const estimatedDuration = estimateDuration(textRef.current, optionsRef.current.rate || 0.9);

            setProgress({
                currentWordIndex: 0,
                totalWords: words.length,
                currentSentenceIndex: 0,
                totalSentences: sentences.length,
                progress: 0,
                timeElapsed: 0,
                estimatedDuration
            });
        }

        intervalRef.current = window.setInterval(updateProgress, 100); // Update every 100ms
    }, [updateProgress, parseText, estimateDuration]);

    const stopProgressTracking = useCallback(() => {
        if (intervalRef.current) {
            window.clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
    }, []);

    const speak = useCallback((text: string, options: TTSOptions = {}) => {
        if (!isSupported || !text.trim()) return;

        speechSynthesis.cancel();

        textRef.current = text;
        optionsRef.current = options;

        const { sentences, words } = parseText(text);
        sentencesRef.current = sentences;
        wordsRef.current = words;

        const utterance = new SpeechSynthesisUtterance(text);

        const voice = options.voice || getPreferredVoice(currentLanguage);
        if (voice) {
            utterance.voice = voice;
            utterance.lang = voice.lang;
        } else {
            utterance.lang = currentLanguage === 'wo' ? 'fr-FR' : `${currentLanguage}-${currentLanguage.toUpperCase()}`;
        }

        utterance.rate = options.rate || 0.9;
        utterance.pitch = options.pitch || 1;
        utterance.volume = options.volume || 1;

        utterance.onstart = () => {
            setIsSpeaking(true);
            setIsPaused(false);
            startProgressTracking();
        };

        utterance.onend = () => {
            setIsSpeaking(false);
            setIsPaused(false);
            stopProgressTracking();
            setProgress(prev => ({
                ...prev,
                progress: 100,
                currentWordIndex: prev.totalWords - 1,
                currentSentenceIndex: prev.totalSentences - 1
            }));
        };

        utterance.onerror = (event) => {
            // Don't log interrupted errors as they're expected when canceling
            if (event.error !== 'interrupted') {
                console.error('TTS Error:', event.error);
            }
            setIsSpeaking(false);
            setIsPaused(false);
            stopProgressTracking();
        };

        utterance.onpause = () => {
            setIsPaused(true);
            stopProgressTracking();
        };

        utterance.onresume = () => {
            setIsPaused(false);
            startProgressTracking();
        };

        utteranceRef.current = utterance;
        speechSynthesis.speak(utterance);
    }, [isSupported, currentLanguage, getPreferredVoice, parseText, startProgressTracking, stopProgressTracking]);

    const pause = useCallback(() => {
        if (isSupported && isSpeaking) {
            speechSynthesis.pause();
        }
    }, [isSupported, isSpeaking]);

    const resume = useCallback(() => {
        if (isSupported && isPaused) {
            speechSynthesis.resume();
        }
    }, [isSupported, isPaused]);

    const stop = useCallback(() => {
        if (isSupported) {
            speechSynthesis.cancel();
            setIsSpeaking(false);
            setIsPaused(false);
            stopProgressTracking();
            setProgress({
                currentWordIndex: 0,
                totalWords: 0,
                currentSentenceIndex: 0,
                totalSentences: 0,
                progress: 0,
                timeElapsed: 0,
                estimatedDuration: 0
            });
        }
    }, [isSupported, stopProgressTracking]);

    // Seek functionality - Note: Web Speech API doesn't support true seeking
    // So we implement "restart from position" functionality
    const seekToPercent = useCallback((percent: number, forceSeek: boolean = false) => {
        if (!textRef.current || !isSupported) return;

        const clampedPercent = Math.max(0, Math.min(100, percent));

        // Only prevent seeking when actively speaking, unless forced
        if (isSpeaking && !forceSeek) {
            console.warn('Cannot seek while speaking. Stop first, then seek.');
            return;
        }

        // Calculate which part of text to start from
        const words = wordsRef.current;
        const startWordIndex = Math.floor((clampedPercent / 100) * words.length);
        const textToSpeak = words.slice(startWordIndex).join(' ');

        if (textToSpeak.trim()) {
            // Update progress immediately
            const newWordIndex = startWordIndex;
            const newSentenceIndex = Math.floor((clampedPercent / 100) * sentencesRef.current.length);

            setProgress(prev => ({
                ...prev,
                currentWordIndex: newWordIndex,
                currentSentenceIndex: newSentenceIndex,
                progress: clampedPercent,
                timeElapsed: (clampedPercent / 100) * prev.estimatedDuration
            }));

            // Start speech from new position
            speak(textToSpeak, optionsRef.current);
        }
    }, [isSupported, isSpeaking, speak]);

    const jumpForward = useCallback((seconds: number = 5) => {
        if (isSpeaking) {
            // For jump controls during playback, we'll stop and restart from new position
            const newTime = progress.timeElapsed + seconds;
            const newPercent = Math.min((newTime / progress.estimatedDuration) * 100, 100);

            // Stop current speech
            speechSynthesis.cancel();
            setIsSpeaking(false);
            setIsPaused(false);
            stopProgressTracking();

            // Small delay to ensure cancellation is processed, then force seek
            setTimeout(() => {
                seekToPercent(newPercent, true); // Force seek even if state hasn't updated yet
            }, 150);
        } else {
            const newTime = progress.timeElapsed + seconds;
            const newPercent = Math.min((newTime / progress.estimatedDuration) * 100, 100);
            seekToPercent(newPercent);
        }
    }, [progress.timeElapsed, progress.estimatedDuration, seekToPercent, isSpeaking, stopProgressTracking]);

    const jumpBackward = useCallback((seconds: number = 5) => {
        if (isSpeaking) {
            // For jump controls during playback, we'll stop and restart from new position
            const newTime = Math.max(progress.timeElapsed - seconds, 0);
            const newPercent = (newTime / progress.estimatedDuration) * 100;

            // Stop current speech
            speechSynthesis.cancel();
            setIsSpeaking(false);
            setIsPaused(false);
            stopProgressTracking();

            // Small delay to ensure cancellation is processed, then force seek
            setTimeout(() => {
                seekToPercent(newPercent, true); // Force seek even if state hasn't updated yet
            }, 150);
        } else {
            const newTime = Math.max(progress.timeElapsed - seconds, 0);
            const newPercent = (newTime / progress.estimatedDuration) * 100;
            seekToPercent(newPercent);
        }
    }, [progress.timeElapsed, progress.estimatedDuration, seekToPercent, isSpeaking, stopProgressTracking]);

    return {
        isSupported,
        isSpeaking,
        isPaused,
        voices,
        progress,
        speak,
        pause,
        resume,
        stop,
        seekToPercent,
        jumpForward,
        jumpBackward,
        currentLanguage
    };
}