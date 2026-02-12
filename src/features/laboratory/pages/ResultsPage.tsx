import { useState, useEffect, useMemo } from 'react';
import { type ColumnDef } from '@tanstack/react-table';
import { Search, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Input } from '@/shared/components/ui/input';
import { Button } from '@/shared/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/components/ui/select';
import { DataTable } from '@/shared/components/custom/DataTable';
import { StatusBadge } from '@/shared/components/custom/StatusBadge';
import { PageHeader } from '@/shared/components/custom/PageHeader';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { Label } from '@/shared/components/ui/label';
import { Separator } from '@/shared/components/ui/separator';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/shared/components/ui/dialog';
import { useResults, useSubmitResults, useVerifyResult, useCriticalResults, useAcknowledgeCritical } from '../hooks/useResults';
import { useFiltersStore } from '../store/filtersStore';
import { useDraftResultsStore } from '../store/draftResultsStore';
import { usePermissions } from '@/shared/lib/auth';
import type { Result } from '../types/result.types';
import { format } from 'date-fns';
import { cn } from '@/shared/lib/utils';
import { toast } from 'sonner';

export default function ResultsPage() {
  const { resultsFilters, setResultsFilters } = useFiltersStore();
  const { data, isLoading, isError, refetch } = useResults();
  const submitMutation = useSubmitResults();
  const verifyMutation = useVerifyResult();
  const { data: criticals } = useCriticalResults();
  const acknowledgeMutation = useAcknowledgeCritical();
  const { can } = usePermissions();
  const [search, setSearch] = useState('');
  const [selectedResult, setSelectedResult] = useState<Result | null>(null);
  const [entryOpen, setEntryOpen] = useState(false);
  const [paramValues, setParamValues] = useState<Record<string, string>>({});
  const { setDraft, getDraft, removeDraft } = useDraftResultsStore();

  const unacknowledgedCriticals = useMemo(
    () => criticals?.filter((c) => !c.acknowledgedAt) || [],
    [criticals]
  );

  useEffect(() => {
    const timer = setTimeout(() => setResultsFilters({ search, page: 1 }), 400);
    return () => clearTimeout(timer);
  }, [search, setResultsFilters]);

  // Load draft when opening entry
  useEffect(() => {
    if (selectedResult) {
      const draft = getDraft(selectedResult.orderId);
      if (draft) {
        setParamValues(draft.parameters);
      } else {
        const initial: Record<string, string> = {};
        selectedResult.parameters.forEach((p) => { initial[p.parameterId] = p.value || ''; });
        setParamValues(initial);
      }
    }
  }, [selectedResult, getDraft]);

  // Autosave draft every 5s
  useEffect(() => {
    if (!selectedResult || !entryOpen) return;
    const timer = setInterval(() => {
      setDraft(selectedResult.orderId, selectedResult.testId, paramValues);
    }, 5000);
    return () => clearInterval(timer);
  }, [selectedResult, entryOpen, paramValues, setDraft]);

  const handleSubmit = async () => {
    if (!selectedResult) return;
    await submitMutation.mutateAsync({ orderId: selectedResult.orderId, parameters: paramValues });
    removeDraft(selectedResult.orderId);
    setEntryOpen(false);
    setSelectedResult(null);
  };

  const handleVerify = (resultId: string) => {
    verifyMutation.mutate(resultId);
  };

  const columns: ColumnDef<Result>[] = [
    { accessorKey: 'orderId', header: 'Order ID', cell: ({ row }) => <span className="font-mono text-sm">{row.original.orderId}</span> },
    { accessorKey: 'patientName', header: 'Patient' },
    { accessorKey: 'testName', header: 'Test' },
    { accessorKey: 'sampleBarcode', header: 'Sample Barcode', cell: ({ row }) => <span className="font-mono text-xs">{row.original.sampleBarcode}</span> },
    { accessorKey: 'status', header: 'Status', cell: ({ row }) => <StatusBadge status={row.original.status} /> },
    { id: 'critical', header: 'Critical', cell: ({ row }) => {
      const hasCritical = row.original.parameters.some((p) => p.isCritical);
      return hasCritical ? (
        <div className="flex items-center gap-1 text-red-600">
          <AlertTriangle className="h-4 w-4 animate-pulse-critical" />
          <span className="text-xs font-medium">CRITICAL</span>
        </div>
      ) : null;
    }},
    { accessorKey: 'enteredAt', header: 'Entered', cell: ({ row }) => row.original.enteredAt ? <span className="text-xs text-muted-foreground">{format(new Date(row.original.enteredAt), 'MMM dd, HH:mm')}</span> : '—' },
    { id: 'actions', header: '', cell: ({ row }) => {
      const r = row.original;
      return (
        <div className="flex gap-1">
          {(r.status === 'PENDING' || r.status === 'ENTERED') && can('results:enter') && (
            <Button size="sm" variant="outline" onClick={() => { setSelectedResult(r); setEntryOpen(true); }}>
              Enter
            </Button>
          )}
          {r.status === 'ENTERED' && can('results:verify') && (
            <Button size="sm" variant="outline" onClick={() => handleVerify(r.id)}>
              <CheckCircle2 className="mr-1 h-3 w-3" /> Verify
            </Button>
          )}
        </div>
      );
    }},
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader title="Results" subtitle="Result entry, review and verification" />

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All Results</TabsTrigger>
          <TabsTrigger value="critical" className="relative">
            Critical
            {unacknowledgedCriticals.length > 0 && (
              <span className="ml-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] text-white">
                {unacknowledgedCriticals.length}
              </span>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4 mt-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search patients, tests..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <Select value={resultsFilters.status || 'ALL'} onValueChange={(v) => setResultsFilters({ status: v === 'ALL' ? undefined : v as Result['status'], page: 1 })}>
              <SelectTrigger className="w-36"><SelectValue placeholder="Status" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">All Status</SelectItem>
                <SelectItem value="PENDING">Pending</SelectItem>
                <SelectItem value="ENTERED">Entered</SelectItem>
                <SelectItem value="VERIFIED">Verified</SelectItem>
                <SelectItem value="RELEASED">Released</SelectItem>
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
            pagination={{ pageIndex: (resultsFilters.page || 1) - 1, pageSize: resultsFilters.pageSize || 20 }}
            onPaginationChange={(p) => setResultsFilters({ page: p.pageIndex + 1, pageSize: p.pageSize })}
          />
        </TabsContent>

        <TabsContent value="critical" className="mt-4">
          <Card className="border-red-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-base text-red-700">Unacknowledged Critical Results</CardTitle>
            </CardHeader>
            <CardContent>
              {unacknowledgedCriticals.length === 0 ? (
                <p className="py-4 text-center text-sm text-muted-foreground">No unacknowledged critical results</p>
              ) : (
                <div className="space-y-3">
                  {unacknowledgedCriticals.map((c) => (
                    <div key={c.id} className="flex items-center justify-between rounded-lg border border-red-200 bg-red-50 p-4">
                      <div>
                        <span className="font-medium">{c.patientName}</span>
                        <span className="mx-2 text-muted-foreground">–</span>
                        <span>{c.testName}: {c.parameterName}</span>
                        <span className="ml-2 font-bold text-red-600">{c.value}</span>
                        <span className="ml-2 text-xs text-muted-foreground">(Ref: {c.referenceRange})</span>
                      </div>
                      <Button size="sm" onClick={() => acknowledgeMutation.mutate(c.id)}>
                        Acknowledge
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Result Entry Dialog */}
      <Dialog open={entryOpen} onOpenChange={(v) => { if (!v) { setEntryOpen(false); setSelectedResult(null); } }}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-auto">
          <DialogHeader>
            <DialogTitle>{selectedResult?.testName} – Result Entry</DialogTitle>
          </DialogHeader>
          {selectedResult && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div><span className="text-muted-foreground">Patient:</span> {selectedResult.patientName}</div>
                <div><span className="text-muted-foreground">Order:</span> <span className="font-mono">{selectedResult.orderId}</span></div>
              </div>
              <Separator />
              <div className="space-y-3">
                {selectedResult.parameters.map((p) => (
                  <div key={p.parameterId} className={cn(
                    'rounded-lg border p-3 transition-colors',
                    p.isCritical ? 'border-red-300 bg-red-50' : 'border-border'
                  )}>
                    <div className="flex items-center justify-between mb-1">
                      <Label className="text-sm font-medium">{p.parameterName}</Label>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        {p.unit && <span>{p.unit}</span>}
                        {p.referenceRange && <span>Ref: {p.referenceRange}</span>}
                        {p.source === 'MACHINE' && (
                          <span className="rounded bg-blue-100 px-1.5 py-0.5 text-[10px] text-blue-700">Machine</span>
                        )}
                      </div>
                    </div>
                    <Input
                      value={paramValues[p.parameterId] || ''}
                      onChange={(e) => setParamValues((prev) => ({ ...prev, [p.parameterId]: e.target.value }))}
                      className={cn(p.isCritical && 'border-red-400 focus-visible:ring-red-400')}
                      placeholder={`Enter ${p.parameterName}`}
                    />
                    {p.isCritical && (
                      <div className="mt-1 flex items-center gap-1 text-xs text-red-600">
                        <AlertTriangle className="h-3 w-3" /> Critical value detected
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <DialogFooter className="gap-2">
                <Button variant="outline" onClick={() => {
                  if (selectedResult) setDraft(selectedResult.orderId, selectedResult.testId, paramValues);
                  toast.info('Draft saved');
                }}>
                  Save Draft
                </Button>
                <Button onClick={handleSubmit} disabled={submitMutation.isPending}>
                  {submitMutation.isPending ? 'Submitting...' : 'Submit Results'}
                </Button>
              </DialogFooter>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
