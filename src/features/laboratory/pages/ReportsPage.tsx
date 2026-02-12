import { type ColumnDef } from '@tanstack/react-table';
import { CheckCircle2, Send, FileDown } from 'lucide-react';
import { Button } from '@/shared/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/components/ui/select';
import { DataTable } from '@/shared/components/custom/DataTable';
import { StatusBadge } from '@/shared/components/custom/StatusBadge';
import { PageHeader } from '@/shared/components/custom/PageHeader';
import { useReports, useVerifyReport, useReleaseReport } from '../hooks/useReports';
import { useFiltersStore } from '../store/filtersStore';
import { usePermissions } from '@/shared/lib/auth';
import type { Report } from '../types/report.types';
import { format } from 'date-fns';
import { toast } from 'sonner';

export default function ReportsPage() {
  const { reportsFilters, setReportsFilters } = useFiltersStore();
  const { data, isLoading, isError, refetch } = useReports();
  const verifyMutation = useVerifyReport();
  const releaseMutation = useReleaseReport();
  const { can } = usePermissions();

  const columns: ColumnDef<Report>[] = [
    { accessorKey: 'id', header: 'Report ID', cell: ({ row }) => <span className="font-mono text-sm">{row.original.id}</span> },
    { accessorKey: 'patientName', header: 'Patient' },
    { accessorKey: 'doctorName', header: 'Doctor' },
    { accessorKey: 'tests', header: 'Tests', cell: ({ row }) => (
      <div className="flex flex-wrap gap-1">{row.original.tests.map((t, i) => <span key={i} className="rounded bg-muted px-1.5 py-0.5 text-xs">{t}</span>)}</div>
    )},
    { accessorKey: 'status', header: 'Status', cell: ({ row }) => <StatusBadge status={row.original.status} /> },
    { accessorKey: 'verifiedAt', header: 'Verified', cell: ({ row }) => row.original.verifiedAt ? <span className="text-xs text-muted-foreground">{format(new Date(row.original.verifiedAt), 'MMM dd, HH:mm')}</span> : '—' },
    { accessorKey: 'releasedAt', header: 'Released', cell: ({ row }) => row.original.releasedAt ? <span className="text-xs text-muted-foreground">{format(new Date(row.original.releasedAt), 'MMM dd, HH:mm')}</span> : '—' },
    { id: 'actions', header: '', cell: ({ row }) => {
      const r = row.original;
      return (
        <div className="flex gap-1">
          {r.status === 'PENDING' && can('reports:verify') && (
            <Button size="sm" variant="outline" onClick={() => verifyMutation.mutate(r.id)}>
              <CheckCircle2 className="mr-1 h-3 w-3" /> Verify
            </Button>
          )}
          {r.status === 'VERIFIED' && can('reports:release') && (
            <Button size="sm" variant="outline" onClick={() => releaseMutation.mutate(r.id)}>
              <Send className="mr-1 h-3 w-3" /> Release
            </Button>
          )}
          {r.status === 'RELEASED' && (
            <Button size="sm" variant="ghost" onClick={() => toast.info('PDF download triggered (mock)')}>
              <FileDown className="mr-1 h-3 w-3" /> PDF
            </Button>
          )}
        </div>
      );
    }},
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader title="Reports" subtitle="Report verification and release management" />

      <div className="flex items-center gap-3">
        <Select value={reportsFilters.status || 'ALL'} onValueChange={(v) => setReportsFilters({ status: v === 'ALL' ? undefined : v as Report['status'], page: 1 })}>
          <SelectTrigger className="w-40"><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">All Status</SelectItem>
            <SelectItem value="PENDING">Pending</SelectItem>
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
        pagination={{ pageIndex: (reportsFilters.page || 1) - 1, pageSize: reportsFilters.pageSize || 20 }}
        onPaginationChange={(p) => setReportsFilters({ page: p.pageIndex + 1, pageSize: p.pageSize })}
      />
    </div>
  );
}
