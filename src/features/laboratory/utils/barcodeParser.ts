// Barcode format: LAB-YYYYMMDD-NNNN
export function parseBarcode(barcode: string): { isValid: boolean; date?: string; sequence?: string } {
  const match = barcode.match(/^LAB-(\d{8})-(\d{4})$/);
  if (!match) return { isValid: false };
  return {
    isValid: true,
    date: match[1],
    sequence: match[2],
  };
}

export function formatBarcode(date: Date, sequence: number): string {
  const d = date.toISOString().slice(0, 10).replace(/-/g, '');
  return `LAB-${d}-${String(sequence).padStart(4, '0')}`;
}
