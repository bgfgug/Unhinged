import { useState, useEffect } from 'react';
import { type ColumnDef } from '@tanstack/react-table';
import { Plus, Printer, XCircle, Search } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/shared/components/ui/button';
import { Input } from '@/shared/components/ui/input';
import { Label } from '@/shared/components/ui/label';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from '@/shared/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/components/ui/select';
import { DataTable } from '@/shared/components/custom/DataTable';
import { StatusBadge } from '@/shared/components/custom/StatusBadge';
import { PageHeader } from '@/shared/components/custom/PageHeader';
import { ConfirmDialog } from '@/shared/components/custom/ConfirmDialog';
import { useOrders, useCreateOrder, useCancelOrder } from '../hooks/useOrders';
import { useFiltersStore } from '../store/filtersStore';
import { usePermissions } from '@/shared/lib/auth';
import type { Order } from '../types/order.types';
import { format } from 'date-fns';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/shared/components/ui/dropdown-menu';
import { toast } from 'sonner';

const createOrderSchema = z.object({
  patientName: z.string().min(1, 'Patient name is required'),
  doctorName: z.string().min(1, 'Doctor name is required'),
  priority: z.enum(['ROUTINE', 'URGENT', 'STAT']),
  clinicalNotes: z.string().optional(),
});
type CreateOrderForm = z.infer<typeof createOrderSchema>;

export default function OrdersPage() {
  const [createOpen, setCreateOpen] = useState(false);
  const [cancelId, setCancelId] = useState<string | null>(null);
  const { ordersFilters, setOrdersFilters } = useFiltersStore();
  const { data, isLoading, isError, refetch } = useOrders();
  const createMutation = useCreateOrder();
  const cancelMutation = useCancelOrder();
  const { can } = usePermissions();
  const [search, setSearch] = useState(ordersFilters.search || '');

  const form = useForm<CreateOrderForm>({
    resolver: zodResolver(createOrderSchema),
    defaultValues: { patientName: '', doctorName: '', priority: 'ROUTINE', clinicalNotes: '' },
  });

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => setOrdersFilters({ search, page: 1 }), 400);
    return () => clearTimeout(timer);
  }, [search, setOrdersFilters]);

  // Ctrl+N shortcut
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
        e.preventDefault();
        if (can('orders:create')) setCreateOpen(true);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [can]);

  const onSubmit = async (values: CreateOrderForm) => {
    await createMutation.mutateAsync({
      patientId: 'pat-new',
      patientName: values.patientName,
      doctorId: 'doc-001',
      doctorName: values.doctorName,
      testIds: ['tst-001'],
      priority: values.priority,
      clinicalNotes: values.clinicalNotes,
    });
    form.reset();
    setCreateOpen(false);
  };

  const columns: ColumnDef<Order>[] = [
    { accessorKey: 'orderId', header: 'Order ID', cell: ({ row }) => <span className="font-mono text-sm font-medium">{row.original.orderId}</span> },
    { accessorKey: 'patientName', header: 'Patient' },
    { accessorKey: 'doctorName', header: 'Doctor' },
    { accessorKey: 'tests', header: 'Tests', cell: ({ row }) => (
      <div className="flex flex-wrap gap-1">
        {row.original.tests.map((t) => (
          <span key={t.testId} className="rounded bg-muted px-1.5 py-0.5 text-xs">{t.testCode}</span>
        ))}
      </div>
    )},
    { accessorKey: 'priority', header: 'Priority', cell: ({ row }) => <StatusBadge status={row.original.priority} /> },
    { accessorKey: 'status', header: 'Status', cell: ({ row }) => <StatusBadge status={row.original.status} /> },
    { accessorKey: 'createdAt', header: 'Created', cell: ({ row }) => <span className="text-xs text-muted-foreground">{format(new Date(row.original.createdAt), 'MMM dd, HH:mm')}</span> },
    { id: 'actions', header: '', cell: ({ row }) => (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="sm">⋮</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => toast.info(`Printing barcode for ${row.original.orderId}`)}>
            <Printer className="mr-2 h-4 w-4" /> Print Barcode
          </DropdownMenuItem>
          {can('orders:cancel') && row.original.status === 'ORDERED' && (
            <DropdownMenuItem className="text-red-600" onClick={() => setCancelId(row.original.id)}>
              <XCircle className="mr-2 h-4 w-4" /> Cancel Order
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    )},
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader title="Orders" subtitle="Manage laboratory test orders">
        {can('orders:create') && (
          <Button onClick={() => setCreateOpen(true)}>
            <Plus className="mr-2 h-4 w-4" /> New Order
          </Button>
        )}
      </PageHeader>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search patients, order IDs..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Select value={ordersFilters.status || 'ALL'} onValueChange={(v) => setOrdersFilters({ status: v === 'ALL' ? undefined : v as Order['status'], page: 1 })}>
          <SelectTrigger className="w-40"><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">All Status</SelectItem>
            <SelectItem value="ORDERED">Ordered</SelectItem>
            <SelectItem value="SAMPLE_COLLECTED">Collected</SelectItem>
            <SelectItem value="IN_PROCESS">In Process</SelectItem>
            <SelectItem value="COMPLETED">Completed</SelectItem>
            <SelectItem value="VERIFIED">Verified</SelectItem>
            <SelectItem value="RELEASED">Released</SelectItem>
            <SelectItem value="CANCELLED">Cancelled</SelectItem>
          </SelectContent>
        </Select>
        <Select value={ordersFilters.priority || 'ALL'} onValueChange={(v) => setOrdersFilters({ priority: v === 'ALL' ? undefined : v as Order['priority'], page: 1 })}>
          <SelectTrigger className="w-32"><SelectValue placeholder="Priority" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">All Priority</SelectItem>
            <SelectItem value="ROUTINE">Routine</SelectItem>
            <SelectItem value="URGENT">Urgent</SelectItem>
            <SelectItem value="STAT">STAT</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <DataTable
        columns={columns}
        data={data?.data || []}
        isLoading={isLoading}
        isError={isError}
        onRetry={refetch}
        pageCount={data?.totalPages}
        manualPagination
        pagination={{ pageIndex: (ordersFilters.page || 1) - 1, pageSize: ordersFilters.pageSize || 20 }}
        onPaginationChange={(p) => setOrdersFilters({ page: p.pageIndex + 1, pageSize: p.pageSize })}
      />

      {/* Create Order Dialog */}
      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Create New Order</DialogTitle>
          </DialogHeader>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <Label>Patient Name</Label>
              <Input {...form.register('patientName')} placeholder="Enter patient name" />
              {form.formState.errors.patientName && <p className="mt-1 text-xs text-red-500">{form.formState.errors.patientName.message}</p>}
            </div>
            <div>
              <Label>Doctor Name</Label>
              <Input {...form.register('doctorName')} placeholder="Enter referring doctor" />
              {form.formState.errors.doctorName && <p className="mt-1 text-xs text-red-500">{form.formState.errors.doctorName.message}</p>}
            </div>
            <div>
              <Label>Priority</Label>
              <Select value={form.watch('priority')} onValueChange={(v) => form.setValue('priority', v as 'ROUTINE' | 'URGENT' | 'STAT')}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="ROUTINE">Routine</SelectItem>
                  <SelectItem value="URGENT">Urgent</SelectItem>
                  <SelectItem value="STAT">STAT</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Clinical Notes (optional)</Label>
              <Input {...form.register('clinicalNotes')} placeholder="Any relevant clinical notes" />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setCreateOpen(false)}>Cancel</Button>
              <Button type="submit" disabled={createMutation.isPending}>
                {createMutation.isPending ? 'Creating...' : 'Create Order'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Cancel Confirm */}
      <ConfirmDialog
        open={!!cancelId}
        onOpenChange={() => setCancelId(null)}
        title="Cancel Order"
        description="Are you sure you want to cancel this order? This action cannot be undone."
        confirmLabel="Cancel Order"
        variant="destructive"
        onConfirm={async () => { if (cancelId) await cancelMutation.mutateAsync(cancelId); }}
      />
    </div>
  );
}
