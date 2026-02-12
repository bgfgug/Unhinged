import { useEffect, useCallback, useRef } from 'react';
import { useBarcodeStore } from '../store/barcodeStore';

const SCAN_THRESHOLD_MS = 50; // Max time between keystrokes for scanner input
const MIN_BARCODE_LENGTH = 8;

export function useBarcodeScanner(onScan?: (barcode: string) => void) {
  const bufferRef = useRef('');
  const lastKeystrokeRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();
  const { setLastScanned } = useBarcodeStore();

  const processBuffer = useCallback(() => {
    const barcode = bufferRef.current.trim();
    if (barcode.length >= MIN_BARCODE_LENGTH) {
      setLastScanned(barcode);
      onScan?.(barcode);
    }
    bufferRef.current = '';
  }, [onScan, setLastScanned]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if user is typing in an input/textarea (unless it's our hidden scanner input)
      const target = e.target as HTMLElement;
      if (
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') &&
        !target.dataset['barcodeScanner']
      ) {
        return;
      }

      const now = Date.now();
      if (e.key === 'Enter') {
        processBuffer();
        return;
      }

      // Only accept printable characters
      if (e.key.length !== 1) return;

      if (now - lastKeystrokeRef.current > SCAN_THRESHOLD_MS * 3) {
        // Too much time passed – reset buffer
        bufferRef.current = '';
      }

      bufferRef.current += e.key;
      lastKeystrokeRef.current = now;

      // Auto-process after brief pause
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(processBuffer, 200);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      clearTimeout(timerRef.current);
    };
  }, [processBuffer]);
}
