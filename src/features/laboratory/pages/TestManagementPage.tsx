import { useState } from 'react';
import { type ColumnDef } from '@tanstack/react-table';
import { Plus, Pencil, Trash2, Search, Folder } from 'lucide-react';
import { Button } from '@/shared/components/ui/button';
import { Input } from '@/shared/components/ui/input';
import { Label } from '@/shared/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/shared/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { DataTable } from '@/shared/components/custom/DataTable';
import { PageHeader } from '@/shared/components/custom/PageHeader';
import { ConfirmDialog } from '@/shared/components/custom/ConfirmDialog';
import { useTests, useCategories, useCreateTest, useUpdateTest, useDeleteTest } from '../hooks/useTests';
import { usePermissions } from '@/shared/lib/auth';
import type { LabTest, TestFilters } from '../types/test.types';
import { cn } from '@/shared/lib/utils';
import { Badge } from '@/shared/components/ui/badge';

export default function TestManagementPage() {
  const [filters, setFilters] = useState<TestFilters>({ page: 1, pageSize: 20 });
  const [editingTest, setEditingTest] = useState<LabTest | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [newTest, setNewTest] = useState({ name: '', code: '', categoryId: '', sampleType: 'BLOOD', price: 0, turnaroundTime: '4h' });
  const { data, isLoading, isError, refetch } = useTests(filters);
  const { data: categories } = useCategories();
  const createMutation = useCreateTest();
  const updateMutation = useUpdateTest();
  const deleteMutation = useDeleteTest();
  const { can } = usePermissions();

  const columns: ColumnDef<LabTest>[] = [
    { accessorKey: 'code', header: 'Code', cell: ({ row }) => <span className="font-mono font-medium">{row.original.code}</span> },
    { accessorKey: 'name', header: 'Test Name' },
    { accessorKey: 'categoryName', header: 'Category', cell: ({ row }) => <Badge variant="secondary">{row.original.categoryName}</Badge> },
    { accessorKey: 'sampleType', header: 'Sample Type', cell: ({ row }) => <span className="text-xs">{row.original.sampleType}</span> },
    { accessorKey: 'parameters', header: 'Parameters', cell: ({ row }) => <span className="text-sm text-muted-foreground">{row.original.parameters.length || 0}</span> },
    { accessorKey: 'price', header: 'Price', cell: ({ row }) => <span className="font-medium">${row.original.price}</span> },
    { accessorKey: 'turnaroundTime', header: 'TAT', cell: ({ row }) => <span className="text-xs">{row.original.turnaroundTime}</span> },
    { accessorKey: 'isActive', header: 'Status', cell: ({ row }) => (
      <span className={cn('rounded-full px-2 py-0.5 text-xs font-medium', row.original.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500')}>
        {row.original.isActive ? 'Active' : 'Inactive'}
      </span>
    )},
    { id: 'actions', header: '', cell: ({ row }) => can('tests:manage') ? (
      <div className="flex gap-1">
        <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => setEditingTest(row.original)}>
          <Pencil className="h-3.5 w-3.5" />
        </Button>
        <Button size="icon" variant="ghost" className="h-8 w-8 text-red-500 hover:text-red-700" onClick={() => setDeleteId(row.original.id)}>
          <Trash2 className="h-3.5 w-3.5" />
        </Button>
      </div>
    ) : null },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader title="Test Catalog" subtitle="Manage laboratory tests and categories">
        {can('tests:manage') && (
          <Button onClick={() => setCreateOpen(true)}>
            <Plus className="mr-2 h-4 w-4" /> Add Test
          </Button>
        )}
      </PageHeader>

      <Tabs defaultValue="tests">
        <TabsList>
          <TabsTrigger value="tests">Tests</TabsTrigger>
          <TabsTrigger value="categories">Categories</TabsTrigger>
        </TabsList>

        <TabsContent value="tests" className="space-y-4 mt-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search tests..." className="pl-9" onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value, page: 1 }))} />
            </div>
            <Select value={filters.categoryId || 'ALL'} onValueChange={(v) => setFilters((f) => ({ ...f, categoryId: v === 'ALL' ? undefined : v, page: 1 }))}>
              <SelectTrigger className="w-44"><SelectValue placeholder="Category" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">All Categories</SelectItem>
                {categories?.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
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
            pagination={{ pageIndex: (filters.page || 1) - 1, pageSize: filters.pageSize || 20 }}
            onPaginationChange={(p) => setFilters((f) => ({ ...f, page: p.pageIndex + 1, pageSize: p.pageSize }))}
          />
        </TabsContent>

        <TabsContent value="categories" className="mt-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories?.map((cat) => (
              <Card key={cat.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-primary/10 p-2">
                      <Folder className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium">{cat.name}</h3>
                      <p className="text-xs text-muted-foreground">{cat.description}</p>
                      <p className="mt-1 text-xs text-muted-foreground">{cat.testCount} tests</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Create Test Dialog */}
      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader><DialogTitle>Add New Test</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div><Label>Test Name</Label><Input value={newTest.name} onChange={(e) => setNewTest((t) => ({ ...t, name: e.target.value }))} /></div>
            <div><Label>Code</Label><Input value={newTest.code} onChange={(e) => setNewTest((t) => ({ ...t, code: e.target.value.toUpperCase() }))} /></div>
            <div>
              <Label>Category</Label>
              <Select value={newTest.categoryId} onValueChange={(v) => setNewTest((t) => ({ ...t, categoryId: v }))}>
                <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
                <SelectContent>{categories?.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div><Label>Price ($)</Label><Input type="number" value={newTest.price} onChange={(e) => setNewTest((t) => ({ ...t, price: Number(e.target.value) }))} /></div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCreateOpen(false)}>Cancel</Button>
            <Button onClick={async () => { await createMutation.mutateAsync(newTest); setCreateOpen(false); setNewTest({ name: '', code: '', categoryId: '', sampleType: 'BLOOD', price: 0, turnaroundTime: '4h' }); }}>
              Create Test
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Test Dialog */}
      {editingTest && (
        <Dialog open={!!editingTest} onOpenChange={() => setEditingTest(null)}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader><DialogTitle>Edit Test: {editingTest.name}</DialogTitle></DialogHeader>
            <div className="space-y-3">
              <div><Label>Test Name</Label><Input defaultValue={editingTest.name} onChange={(e) => setEditingTest({ ...editingTest, name: e.target.value })} /></div>
              <div><Label>Price ($)</Label><Input type="number" defaultValue={editingTest.price} onChange={(e) => setEditingTest({ ...editingTest, price: Number(e.target.value) })} /></div>
              <div><Label>Turnaround Time</Label><Input defaultValue={editingTest.turnaroundTime} onChange={(e) => setEditingTest({ ...editingTest, turnaroundTime: e.target.value })} /></div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setEditingTest(null)}>Cancel</Button>
              <Button onClick={async () => { await updateMutation.mutateAsync({ id: editingTest.id, data: { name: editingTest.name, price: editingTest.price, turnaroundTime: editingTest.turnaroundTime } }); setEditingTest(null); }}>
                Save Changes
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* Delete Confirm */}
      <ConfirmDialog
        open={!!deleteId}
        onOpenChange={() => setDeleteId(null)}
        title="Delete Test"
        description="Are you sure? This will permanently remove this test from the catalog."
        confirmLabel="Delete"
        variant="destructive"
        onConfirm={async () => { if (deleteId) await deleteMutation.mutateAsync(deleteId); }}
      />
    </div>
  );
}
