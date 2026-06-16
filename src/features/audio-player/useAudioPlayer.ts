import { useCallback, useEffect, useRef, useState } from 'react';
import { Howl } from 'howler';

const CACHE_NAME = 'mcn-audio-guides';
const FALLBACK_SRC = 'data:audio/wav;base64,UklGRkZWAABXQVZFZm10IBAAAAABAAEAIlYAAESsAAACABAAZGF0YSJWAAAAADMDWgZnCU4MBA99EbETlRUiF1IYIRmLGY0ZKhlhGDYXrhXOE58RKg93DJIJhwZhAy4A+/zU+cX22/Mi8aXubeyF6vLovOfo5nnmcObO5pHnt+g66hTsP+6x8GDzQ/ZM+XD8o//WAv8FEAn8C7gOORF0E2IV+RY1GA8ZhBmSGToZfRhdF98VCRTjEXQPyAzoCeEGvgOMAFj9Lvoc9y30bvHq7qrsuOob6dvn++aA5mzmvuZ255DoCera6/ztZvAP8+318vgU/Eb/eQKkBbgIqQtrDvMQNxMuFdAWFhj7GHwZlhlJGZcYghcPFkMUJRK+DxkNPgo7BxoE6QC1/Yn6dPeB9LzxMO/o7OzqRun65xDnieZp5rDmXOds6Nrpoeu67R3wv/KX9Zn4uPvo/hwCSQVgCFYLHg6tEPkS+RSlFvUX5hhyGZgZVxmwGKYXPRZ7FGYSCBBpDZQKlAd2BEYBEv7l+sz31PQJ8nfvJu0i63HpG+gl55PmZ+ai5kPnSOis6Wnree3U73DyQvU/+Fz7i/6/Ae0ECAgCC88NZhC6EsMUeRbUF88YZxmZGWQZyBjKF2sWsxSnElAQuA3oCu0H0gSjAW/+QPsl+Cn1WPK+72btWOue6T3oPOef5mfml+Ys5yXofuky6zntjO8h8u705/cA+y7+YgGSBK8HrQqADR4QehKMFEsWsRe4GFsZmBlvGd8Y6xeYFukU5hKYEAYOPQtGCC0FAQLM/pz7fvh99afyB/Cn7ZDrzOlh6FXnrOZo5ozmFucE6FPp/Or67EXv0/Ga9I73pfrR/QUBNgRWB1gKMQ3VDzkSVBQdFo0XnxhOGZcZeRn1GAwYwxYeFSUT3hBUDpALngiJBV4CKv/4+9f40/X38lDw6O3J6/vphehu57rma+aD5gHn5Oco6cfqvOz/7oXxRvQ290r6dP2oANkD/AYCCuAMiw/3ERoU7RVoF4UYPxmTGYEZCRkrGO0WUhViEyQRoQ7jC/UI5AW6Aof/Vfwx+Sn2SPOa8CvuA+wr6qvoiefJ5m/me+bu5sXn/uiU6n/sue458fTz3/bv+Rf9SgB9A6IGrAmPDEAPtBHgE70VQhdpGC8ZjxmJGRwZShgWF4YVnxNpEe0ONQxNCT4GFwPk/7H8i/l/9pnz5fBu7j7sXOrS6KXn2uZ05nTm3Oao59boYepD7HXu7fCi84j2lPm6/O7/IANIBlUJPgz1DnARpROLFRoXTRgdGYkZjxktGWYYPhe4FdoTrRE5D4cMowmZBnQDQQAO/eb51vbr8zHxs+557I/q+ujC5+zmeuZv5svmjOev6DDqCewx7qLwUPMx9jr5XvyQ/8QC7QX+COsLqQ4rEWgTWBXxFi8YCxmCGZMZPRmCGGQX6BUVFPARgw/YDPoJ8wbQA54Aa/1B+i73PvR+8fjutuzC6iTp4ef/5oLma+a75nHniegA6s/r7+1Y8P/y2/Xg+AL8M/9nApIFpwiYC1wO5RArEyQVxxYPGPcYehmWGUwZnBiKFxgWThQyEs0PKQ1PCk0HLAT8AMj9nPqF95H0y/E+7/Ts9+pO6QHoFOeL5mjmreZX52To0OmW663tDvCv8ob1h/im+9b+CgI3BU4IRQsODp8Q7RLuFJwW7xfhGHAZmBlaGbUYrhdHFoYUcxIWEHgNpQqmB4gEWQEl/vf63vfl9Bnyhe8z7S3reuki6CrnleZn5qDmP+dB6KLpXuts7cbvYPIx9S74Svt5/q0B2wT2B/EKwA1XEK0SuBRwFs0XyxhlGZkZZhnNGNAXdBa+FLQSXhDIDfkK/wfkBLYBgv5T+zb4OfVo8s3vc+1j66fpROhB56HmZ+aU5ijnH+h26SfrLe1+7xHy3fTV9+76G/5PAX8EnQecCnENDxBtEoEUQhaqF7MYWBmYGXEZ5BjyF6AW9BTzEqYQFg5NC1cIQAUTAt/+r/uQ+I71t/IV8LTtm+vV6WjoWueu5mnmiuYS5/7nSuny6u7sN+/D8Yn0ffeT+r798gAjBEQHRwohDcYPLBJIFBMWhheaGEsZlhl7GfkYEhjLFikVMRPsEGMOoQuvCJsFcAI8/wv86fjk9QfzX/D17dTrBOqN6HPnveZr5oHm/ebe5x/pveqw7PHudvE29CX3N/ph/ZUAxwPqBvEJ0Ax8D+kRDxTkFWAXfxg8GZMZgxkNGTIY9RZdFW4TMhGwDvQLBwn2Bc0Cmv9n/EP5OvZY86nwOO4O7DXqs+iO58zmb+Z55urmv+f26Irqc+ys7irx4/PN9t35Bf04AGsDkAabCX8MMQ+mEdQTsxU6F2QYKxmOGYoZHxlPGB4XkBWrE3cR/A5GDF4JUQYqA/f/xPyd+ZH2qvP18HzuSexm6troq+fd5nXmc+bY5qLnzuhX6jjsZ+7e8JHzd/aC+aj82/8OAzUGRAktDOYOYhGZE4EVEhdHGBoZiBmQGTAZbBhGF8EV5hO6EUgPmAy1CasGhgNUACD9+Pno9vzzQPHA7oXsmeoC6cjn8OZ85m7mx+aG56foJur96yTuk/BA8yD2KPlL/H7/sQLbBe0I2wuZDh0RXBNNFekWKBgHGYEZlBlAGYcYbBfyFSAU/RGSD+gMCwoFB+MDsQB9/VP6P/dP9I3xBu/D7M3qLOnn5wPnhOZq5rjma+eC6Pbpw+vi7Unw7/LK9c747/sg/1QCgAWVCIgLTA7XEB8TGRW/FgkY8xh4GZcZTxmhGJEXIhZZFD8S3A85DWAKXgc/BA4B2v2u+pf3ovTb8UzvAe0C61fpB+gY543maOaq5lLnXejH6YvroO0A8J/ydfV1+JP7w/73ASQFPQg0C/4NkBDgEuQUkxboF90YbhmZGVwZuhi1F1AWkRSAEiUQiA22CrgHmwRrATf+Cfvv9/b0KfKT70DtOOuD6SnoLueY5mfmnuY65zromelT62Dtt+9Q8iD1HPg3+2b+mgHJBOQH4AqwDUkQoBKtFGcWxhfGGGIZmRloGdIY1xd9FsgUwBJtENcNCgsRCPcEyQGV/mX7SPhK9Xjy2++A7W/rsOlL6EbnpOZn5pLmI+cY6G3pHOsg7XDvAvLM9MP33PoJ/j0BbQSLB4sKYQ0AEGASdRQ5FqMXrhhWGZgZcxnoGPkXqRb+FP8StBAlDl4LaQhSBSYC8v7B+6L4oPXH8iTwwe2n697pb+hf57HmaeaI5g3n9+dB6efq4ewp77TxePRr94D6rP3gABEEMgc2ChENtw8eEj0UChZ+F5UYSBmWGXwZ/RgZGNQWMxU9E/oQcw6xC8EIrQWDAk//Hfz7+PX1GPNu8APu4OsO6pToeefA5mzmf+b55tjnF+mz6qTs4+5n8SX0E/cl+k/9ggC1A9gG4AnADG0P3BEDFNoVWRd6GDkZkhmEGRAZOBj+FmcVexNAEcAOBAwYCQgG4AKs/3r8VflL9mjzuPBG7hrsP+q66JTn0OZw5njm5ua55+7of+pn7J7uGvHT87z2y/ny/CUAWAN+BokJbwwiD5kRyBOpFTIXXhgoGY0ZixkjGVUYJheaFbcThBELD1YMbwljBjwDCQDW/K/5ova68wTxie5V7HDq4uix5+HmduZy5tXmnOfG6E3qLOxa7s/wgfNl9nD5lfzI//sCIwYzCR0M1g5UEY0TdhUKF0EYFhmHGZEZNBlyGE0XyxXyE8gRVw+oDMYJvQaZA2YAM/0K+vn2DPRQ8c7ukuyj6gvpzufz5n3mbebE5oHnoOgc6vHrF+6E8DDzD/YW+Tn8a/+fAskF2wjKC4oODxFQE0MV4RYiGAMZfxmVGUMZjRhzF/wVLBQLEqEP+QwcChcH9QPEAJD9ZfpR91/0nfEU78/s1+o16e7nB+eF5mrmteZm53ro7em469TtOvDf8rn1vPjd+w7/QgJtBYMIdws9DskQEhMOFbYWAhjuGHYZlxlSGaYYmBcrFmUUTBLrD0kNcgpwB1EEIQHt/cD6qfez9OrxWu8N7QzrYOkO6Bznj+Zo5qjmTedW6L7pf+uT7fHvj/Jk9WP4gfux/uUBEgUrCCML7w2CENMS2RSKFuEX2BhsGZkZXxm/GLwXWRadFI0SMxCYDccKygetBH4BSv4c+wH4B/U48qLvTO1C64zpMOgz55rmZ+ab5jXnM+iQ6UjrU+2p70DyD/UK+CX7U/6HAbYE0gfPCqANOhCUEqIUXha/F8EYYBmZGWsZ1hjeF4YW0xTNEnsQ5w0bCyIICQXbAaf+ePta+Fv1iPLq743teuu56VLoS+em5mjmkOYf5xHoZOkS6xPtYe/y8bv0svfJ+vb9KgFaBHkHegpRDfIPUxJqFDAWnBepGFMZmBl1GewY/xeyFgkVDBPCEDUObwt7CGQFOAIE/9T7s/ix9dfyM/DO7bLr6Ol26GTntOZq5obmCefx5znp3OrV7BvvpPFo9Fn3bvqZ/c0A/gMgByUKAQ2oDxESMRQAFncXjxhFGZUZfhkBGR8Y3BY+FUoTCBGCDsIL0gi/BZUCYv8w/A35BvYo833wEO7r6xjqnOh+58PmbeZ+5vXm0ecP6ajqmOzV7lfxFfQC9xP6PP1wAKIDxgbPCbAMXg/PEfcT0BVRF3QYNRmRGYYZFBk+GAYXcRWHE00Rzw4VDCoJGgbyAr//jPxn+V32efPH8FPuJuxI6sLomufT5nHmd+bj5rPn5uh16lvskO4L8cLzq/a4+eD8EgBGA2wGeAleDBMPixG9E58VKhdYGCQZjBmMGSYZWxguF6QVwhOSERsPZwyBCXUGTwMcAOn8wvmz9svzE/GX7mHseurq6Lbn5OZ35nHm0eaX577oQ+og7EzuwPBx81T2XvmD/Lb/6QIRBiEJDAzHDkcRgRNsFQIXOxgSGYUZkRk3GXcYVRfVFf0T1RFmD7gM1wnPBqsDeQBG/Rz6C/cd9F/x3O6e7K7qE+nV5/fmf+Zt5sHme+eY6BPq5usJ7nXwIPP+9QT5J/xY/4wCtgXKCLoLew4BEUQTORXYFhwY/xh9GZUZRhmSGHsXBRY3FBgSsA8JDS0KKQcIBNYAov13+mL3cPSs8SLv2+zi6j3p9OcL54fmaeay5mHnc+jj6azr';

type PlaybackRate = 0.5 | 1 | 1.5 | 2;

export function useAudioPlayer(src?: string) {
  const howlRef = useRef<Howl | null>(null);
  const frameRef = useRef<number | null>(null);
  const speedRef = useRef<PlaybackRate>(1);
  const volumeRef = useRef(1);
  const hasTriedFallbackRef = useRef(false);

  const [activeSrc, setActiveSrc] = useState<string | undefined>(src);

  const [isPlaying, setPlaying] = useState(false);
  const [isLoading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speed, setSpeed] = useState<PlaybackRate>(1);
  const [volume, setVolume] = useState(1);
  const [error, setError] = useState<string | undefined>();
  const [isDownloaded, setDownloaded] = useState(false);

  const cancelFrame = useCallback(() => {
    if (frameRef.current) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
  }, []);

  const tick = useCallback(() => {
    const howl = howlRef.current;
    if (!howl) return;
    setProgress((howl.seek() as number) || 0);
    frameRef.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    setActiveSrc(src);
    hasTriedFallbackRef.current = false;
  }, [src]);

  useEffect(() => {
    if (!activeSrc) return undefined;

    setLoading(true);
    setError(undefined);
    setProgress(0);
    setDuration(0);
    setPlaying(false);

    const useHtml5 = /^https?:/i.test(activeSrc);

    const sound = new Howl({
      src: [activeSrc],
      html5: useHtml5,
      preload: true,
      rate: speedRef.current,
      volume: volumeRef.current,
      onload: () => {
        setDuration(sound.duration() || 0);
        setLoading(false);
      },
      onloaderror: (_id: number, message: unknown) => {
        cancelFrame();
        sound.unload();
        if (!hasTriedFallbackRef.current && activeSrc !== FALLBACK_SRC) {
          hasTriedFallbackRef.current = true;
          setActiveSrc(FALLBACK_SRC);
          return;
        }
        const errorMessage = typeof message === 'string' ? message : 'Audio load error';
        setError(errorMessage);
        setLoading(false);
      },
      onplay: () => {
        setPlaying(true);
        cancelFrame();
        tick();
      },
      onpause: () => {
        setPlaying(false);
        cancelFrame();
      },
      onstop: () => {
        setPlaying(false);
        cancelFrame();
        setProgress(0);
      },
      onend: () => {
        setPlaying(false);
        cancelFrame();
        setProgress(sound.duration() || 0);
      },
      onplayerror: (_id: number, message: unknown) => {
        const errorMessage = typeof message === 'string' ? message : 'Playback error';
        setError(errorMessage);
        setPlaying(false);
      },
    });

    howlRef.current = sound;

    return () => {
      cancelFrame();
      sound.unload();
      if (howlRef.current === sound) {
        howlRef.current = null;
      }
    };
  }, [activeSrc, cancelFrame, tick]);

  useEffect(() => {
    let mounted = true;
    async function checkCache() {
      if (!activeSrc || typeof window === 'undefined' || !('caches' in window)) {
        if (mounted) setDownloaded(false);
        return;
      }
      try {
        const cache = await caches.open(CACHE_NAME);
        const match = await cache.match(activeSrc);
        if (mounted) setDownloaded(Boolean(match));
      } catch {
        if (mounted) setDownloaded(false);
      }
    }
    checkCache();
    return () => {
      mounted = false;
    };
  }, [activeSrc]);

  const play = useCallback(async () => {
    try {
      const sound = howlRef.current;
      if (!sound) return;
      await sound.play();
    } catch (e: any) {
      setError(e?.message || 'Playback error');
    }
  }, []);

  const pause = useCallback(() => {
    const sound = howlRef.current;
    if (!sound) return;
    sound.pause();
  }, []);

  const seek = useCallback((seconds: number) => {
    const sound = howlRef.current;
    if (!sound) return;
    const clamped = Math.max(0, Math.min(sound.duration() || 0, seconds));
    sound.seek(clamped);
    setProgress(clamped);
  }, []);

  const setSpeedFn = useCallback((value: PlaybackRate) => {
    speedRef.current = value;
    setSpeed(value);
    howlRef.current?.rate(value);
  }, []);

  const setVolumeFn = useCallback((value: number) => {
    const vol = Math.min(1, Math.max(0, value));
    volumeRef.current = vol;
    setVolume(vol);
    howlRef.current?.volume(vol);
  }, []);

  const download = useCallback(async () => {
    if (!src) return;
    try {
      const response = await fetch(src, { mode: 'cors' });
      if (!response.ok) {
        throw new Error('Unable to download audio');
      }
      const blob = await response.blob();
      const filename = src.split('/').pop() || 'audio-guide.mp3';
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = filename;
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      URL.revokeObjectURL(url);

      if (typeof window !== 'undefined' && 'caches' in window) {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(src, new Response(blob.slice(), { headers: { 'Content-Type': blob.type || 'audio/mpeg' } }));
        setDownloaded(true);
      }
    } catch (e: any) {
      setError(e?.message || 'Unable to download audio');
    }
  }, [src]);

  return {
    play,
    pause,
    seek,
    setSpeed: setSpeedFn,
    setVolume: setVolumeFn,
    download,
    isPlaying,
    isLoading,
    isDownloaded,
    progress,
    duration,
    speed,
    volume,
    error,
  } as const;
}

export default useAudioPlayer;
