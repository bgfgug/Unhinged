import { create } from 'zustand';

interface BarcodeState {
  scanBuffer: string;
  lastScannedBarcode: string | null;
  onScanCallback: ((barcode: string) => void) | null;
  setScanBuffer: (buffer: string) => void;
  setLastScanned: (barcode: string) => void;
  setOnScanCallback: (cb: ((barcode: string) => void) | null) => void;
  reset: () => void;
}

export const useBarcodeStore = create<BarcodeState>((set) => ({
  scanBuffer: '',
  lastScannedBarcode: null,
  onScanCallback: null,
  setScanBuffer: (buffer) => set({ scanBuffer: buffer }),
  setLastScanned: (barcode) => set({ lastScannedBarcode: barcode }),
  setOnScanCallback: (cb) => set({ onScanCallback: cb }),
  reset: () => set({ scanBuffer: '', lastScannedBarcode: null }),
}));
