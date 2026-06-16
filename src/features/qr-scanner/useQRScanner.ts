import { useCallback, useEffect, useRef, useState } from 'react';

type Html5QrcodeModule = typeof import('html5-qrcode');
type ScannerStatus = 'idle' | 'initializing' | 'scanning' | 'stopped' | 'error';
type PermissionStatus = 'unknown' | 'granted' | 'denied';

const SUCCESS_BEEP =
  'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAESsAACJWAAACABAAZGF0YQAAAAA='; // short click feedback

export function useQRScanner(onSuccess?: (code: string) => void) {
  const [status, setStatus] = useState<ScannerStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const [permissionStatus, setPermissionStatus] = useState<PermissionStatus>('unknown');
  const [lastResult, setLastResult] = useState<string | null>(null);
  const scannerRef = useRef<InstanceType<Html5QrcodeModule['Html5Qrcode']> | null>(null);
  const moduleRef = useRef<Html5QrcodeModule | null>(null);
  const containerId = useRef(`qr-${Math.random().toString(36).slice(2)}`).current;
  const beepRef = useRef<HTMLAudioElement | null>(null);
  const lastResultRef = useRef<string | null>(null);

  const playFeedback = useCallback(() => {
    if ('vibrate' in navigator) {
      navigator.vibrate?.(160);
    }
    if (!beepRef.current) {
      beepRef.current = new Audio(SUCCESS_BEEP);
      beepRef.current.volume = 0.25;
    }
    beepRef.current?.play().catch(() => {
      /* ignore autoplay blocks */
    });
  }, []);

  const stopScanner = useCallback(async () => {
    try {
      await scannerRef.current?.stop();
      await scannerRef.current?.clear();
    } catch {
      // ignore stop errors
    } finally {
      scannerRef.current = null;
      lastResultRef.current = null;
      setLastResult(null);
      setStatus('stopped');
    }
  }, []);

  const ensureModule = useCallback(async () => {
    if (moduleRef.current) return moduleRef.current;
    const mod = await import('html5-qrcode');
    moduleRef.current = mod;
    return mod;
  }, []);

  const startScanner = useCallback(async () => {
    setError(null);
    setStatus('initializing');
    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error('Camera not supported on this device');
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        stream.getTracks().forEach((track) => track.stop());
        setPermissionStatus('granted');
      } catch (mediaError: any) {
        setPermissionStatus('denied');
        if (mediaError?.name === 'NotAllowedError') {
          throw new Error('Camera permission denied');
        }
        throw mediaError;
      }

      const { Html5Qrcode } = await ensureModule();
      const qr = new Html5Qrcode(containerId, { verbose: false });
      scannerRef.current = qr;

      await qr.start(
        { facingMode: 'environment' },
        {
          fps: 12,
          qrbox: (viewfinderWidth: number, viewfinderHeight: number) => {
            const minEdge = Math.min(viewfinderWidth, viewfinderHeight);
            const size = Math.max(180, Math.floor(minEdge * 0.72));
            return { width: size, height: size };
          },
        },
        (decodedText: string) => {
          if (decodedText === lastResultRef.current) return;
          lastResultRef.current = decodedText;
          setLastResult(decodedText);
          playFeedback();
          onSuccess?.(decodedText);
        },
        (scanError: string) => {
          if (import.meta.env?.DEV) {
            console.debug('[qr-scan-error]', scanError);
          }
        },
      );

      lastResultRef.current = null;
      setLastResult(null);
      setStatus('scanning');
    } catch (err: any) {
      setStatus('error');
      setError(err?.message || 'Unable to start scanner');
    }
  }, [containerId, ensureModule, onSuccess, playFeedback]);

  useEffect(() => {
    return () => {
      void stopScanner();
    };
  }, [stopScanner]);

  const decodeFile = useCallback(
    async (file: File) => {
      const { Html5Qrcode } = await ensureModule();
      const existing = scannerRef.current;
      const instance =
        existing ?? new Html5Qrcode(containerId, { verbose: false });

      try {
        const result = await instance.scanFile(file, true);
        playFeedback();
        setLastResult(result);
        onSuccess?.(result);
        return result;
      } catch (err: unknown) {
        const message =
          err instanceof Error ? err.message : typeof err === 'string' ? err : 'Unable to decode image';
        setError(message);
        throw err;
      } finally {
        if (!existing) {
          try {
            await instance.clear();
          } catch {
            /* ignore */
          }
          try {
            await instance.stop();
          } catch {
            /* ignore */
          }
        }
      }
    },
    [containerId, ensureModule, onSuccess, playFeedback],
  );

  

  return {
    containerId,
    startScanner,
    stopScanner,
    status,
    error,
    permissionStatus,
    lastResult,
    decodeFile,
  } as const;
}

export default useQRScanner;
