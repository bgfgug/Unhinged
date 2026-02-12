import { useState, useEffect, useCallback } from 'react';
import { type ColumnDef } from '@tanstack/react-table';
import { Search, ScanBarcode } from 'lucide-react';
import { Input } from '@/shared/components/ui/input';
import { Button } from '@/shared/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/components/ui/select';
import { DataTable } from '@/shared/components/custom/DataTable';
import { StatusBadge } from '@/shared/components/custom/StatusBadge';
import { PageHeader } from '@/shared/components/custom/PageHeader';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/shared/components/ui/dropdown-menu';
import { useSamples, useUpdateSampleStatus, useSampleByBarcode } from '../hooks/useSamples';
import { useBarcodeScanner } from '../hooks/useBarcodeScanner';
import { useFiltersStore } from '../store/filtersStore';
import type { Sample } from '../types/sample.types';
import { format } from 'date-fns';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/shared/components/ui/dialog';
import { Separator } from '@/shared/components/ui/separator';

export default function SamplesPage() {
  const { samplesFilters, setSamplesFilters } = useFiltersStore();
  const { data, isLoading, isError, refetch } = useSamples();
  const updateStatus = useUpdateSampleStatus();
  const [search, setSearch] = useState(samplesFilters.search || '');
  const [scannedBarcode, setScannedBarcode] = useState('');
  const { data: scannedSample } = useSampleByBarcode(scannedBarcode);
  const [detailOpen, setDetailOpen] = useState(false);

  const handleScan = useCallback((barcode: string) => {
    setScannedBarcode(barcode);
    setDetailOpen(true);
    toast.info(`Barcode scanned: ${barcode}`);
  }, []);

  useBarcodeScanner(handleScan);

  useEffect(() => {
    const timer = setTimeout(() => setSamplesFilters({ search, page: 1 }), 400);
    return () => clearTimeout(timer);
  }, [search, setSamplesFilters]);

  const handleStatusAction = (id: string, action: 'collect' | 'receive' | 'process' | 'reject') => {
    updateStatus.mutate({ id, action });
  };

  const columns: ColumnDef<Sample>[] = [
    { accessorKey: 'barcode', header: 'Barcode', cell: ({ row }) => (
      <button onClick={() => { setScannedBarcode(row.original.barcode); setDetailOpen(true); }}
        className="font-mono text-sm font-medium text-primary hover:underline cursor-pointer">
        {row.original.barcode}
      </button>
    )},
    { accessorKey: 'patientName', header: 'Patient' },
    { accessorKey: 'testName', header: 'Test' },
    { accessorKey: 'sampleType', header: 'Type', cell: ({ row }) => <span className="text-xs rounded bg-muted px-1.5 py-0.5">{row.original.sampleType}</span> },
    { accessorKey: 'status', header: 'Status', cell: ({ row }) => <StatusBadge status={row.original.status} /> },
    { accessorKey: 'collectedAt', header: 'Collected', cell: ({ row }) => row.original.collectedAt ? <span className="text-xs text-muted-foreground">{format(new Date(row.original.collectedAt), 'MMM dd, HH:mm')}</span> : <span className="text-xs text-muted-foreground">—</span> },
    { id: 'actions', header: '', cell: ({ row }) => {
      const s = row.original;
      const nextActions: { label: string; action: 'collect' | 'receive' | 'process' | 'reject'; show: boolean }[] = [
        { label: 'Collect', action: 'collect', show: s.status === 'PENDING' },
        { label: 'Receive', action: 'receive', show: s.status === 'COLLECTED' },
        { label: 'Process', action: 'process', show: s.status === 'RECEIVED' },
        { label: 'Reject', action: 'reject', show: !['COMPLETED', 'REJECTED'].includes(s.status) },
      ];
      const available = nextActions.filter((a) => a.show);
      if (!available.length) return null;
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild><Button variant="ghost" size="sm">⋮</Button></DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {available.map((a) => (
              <DropdownMenuItem key={a.action} onClick={() => handleStatusAction(s.id, a.action)}
                className={a.action === 'reject' ? 'text-red-600' : ''}>
                {a.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      );
    }},
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader title="Samples" subtitle="Specimen lifecycle management">
        <Button variant="outline" onClick={() => toast.info('Scan a barcode or type one in the search bar')}>
          <ScanBarcode className="mr-2 h-4 w-4" /> Scan Barcode
        </Button>
      </PageHeader>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search barcodes, patients..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            data-barcode-scanner
          />
        </div>
        <Select value={samplesFilters.status || 'ALL'} onValueChange={(v) => setSamplesFilters({ status: v === 'ALL' ? undefined : v as Sample['status'], page: 1 })}>
          <SelectTrigger className="w-36"><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">All Status</SelectItem>
            <SelectItem value="PENDING">Pending</SelectItem>
            <SelectItem value="COLLECTED">Collected</SelectItem>
            <SelectItem value="RECEIVED">Received</SelectItem>
            <SelectItem value="IN_PROCESS">In Process</SelectItem>
            <SelectItem value="COMPLETED">Completed</SelectItem>
            <SelectItem value="REJECTED">Rejected</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <DataTable
        columns={columns}
        data={data?.data || []}
        isLoading={isLoading}
        isError={isError}
        onRetry={refetch}
        pageCount={data?.totalPages}
        manualPagination
        pagination={{ pageIndex: (samplesFilters.page || 1) - 1, pageSize: samplesFilters.pageSize || 20 }}
        onPaginationChange={(p) => setSamplesFilters({ page: p.pageIndex + 1, pageSize: p.pageSize })}
      />

      {/* Scanned Sample Detail Dialog */}
      <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Sample Details</DialogTitle>
          </DialogHeader>
          {scannedSample ? (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><span className="text-muted-foreground">Barcode:</span> <span className="font-mono font-medium">{scannedSample.barcode}</span></div>
                <div><span className="text-muted-foreground">Status:</span> <StatusBadge status={scannedSample.status} /></div>
                <div><span className="text-muted-foreground">Patient:</span> {scannedSample.patientName}</div>
                <div><span className="text-muted-foreground">Test:</span> {scannedSample.testName}</div>
                <div><span className="text-muted-foreground">Type:</span> {scannedSample.sampleType}</div>
                <div><span className="text-muted-foreground">Collected:</span> {scannedSample.collectedAt ? format(new Date(scannedSample.collectedAt), 'MMM dd, HH:mm') : '—'}</div>
              </div>
              <Separator />
              {/* Sample Timeline */}
              <div className="flex items-center gap-2 overflow-x-auto py-2">
                {(['PENDING', 'COLLECTED', 'RECEIVED', 'IN_PROCESS', 'COMPLETED'] as const).map((step, i) => {
                  const steps = ['PENDING', 'COLLECTED', 'RECEIVED', 'IN_PROCESS', 'COMPLETED'];
                  const currentIdx = steps.indexOf(scannedSample.status);
                  const isComplete = i <= currentIdx;
                  const isCurrent = i === currentIdx;
                  return (
                    <div key={step} className="flex items-center gap-2">
                      <div className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${isComplete ? 'bg-green-500 text-white' : isCurrent ? 'bg-primary text-white' : 'bg-muted text-muted-foreground'}`}>
                        {i + 1}
                      </div>
                      <span className={`text-xs whitespace-nowrap ${isComplete ? 'text-green-600 font-medium' : 'text-muted-foreground'}`}>{step.replace('_', ' ')}</span>
                      {i < 4 && <div className={`h-0.5 w-8 ${isComplete ? 'bg-green-500' : 'bg-muted'}`} />}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <p className="text-muted-foreground">No sample found for barcode: {scannedBarcode}</p>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
