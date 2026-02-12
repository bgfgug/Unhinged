import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { type ColumnDef } from '@tanstack/react-table';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Activity, TestTubes, ClipboardCheck, AlertTriangle, TrendingUp, TrendingDown, Bell } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { Button } from '@/shared/components/ui/button';
import { DataTable } from '@/shared/components/custom/DataTable';
import { StatusBadge } from '@/shared/components/custom/StatusBadge';
import { PageHeader } from '@/shared/components/custom/PageHeader';
import { LoadingSkeleton } from '@/shared/components/custom/LoadingSkeleton';
import { useDashboardStats, useSampleQueue, useProcessingQueue, useWorkloadData } from '../hooks/useDashboard';
import { useCriticalResults, useAcknowledgeCritical } from '../hooks/useResults';
import type { QueueItem } from '../types/dashboard.types';
import type { CriticalResult } from '../types/result.types';
import { cn } from '@/shared/lib/utils';

export default function DashboardPage() {
  const { data: stats, isLoading: statsLoading } = useDashboardStats();
  const { data: sampleQueue, isLoading: sqLoading } = useSampleQueue();
  const { data: processingQueue, isLoading: pqLoading } = useProcessingQueue();
  const { data: workload, isLoading: wlLoading } = useWorkloadData();
  const { data: criticals } = useCriticalResults();
  const acknowledgeMutation = useAcknowledgeCritical();
  const navigate = useNavigate();

  const unacknowledged = criticals?.filter((c) => !c.acknowledgedAt) || [];

  if (statsLoading) return <LoadingSkeleton variant="card" />;

  const statCards = [
    { label: 'Orders Today', value: stats?.ordersToday || 0, change: stats?.ordersChange || 0, icon: Activity, color: 'text-blue-600 bg-blue-50' },
    { label: 'Pending Samples', value: stats?.pendingSamples || 0, change: stats?.samplesChange || 0, icon: TestTubes, color: 'text-orange-600 bg-orange-50' },
    { label: 'Pending Verification', value: stats?.pendingVerification || 0, change: stats?.verificationChange || 0, icon: ClipboardCheck, color: 'text-purple-600 bg-purple-50' },
    { label: 'Critical Results', value: unacknowledged.length, change: stats?.criticalChange || 0, icon: AlertTriangle, color: 'text-red-600 bg-red-50' },
  ];

  const queueColumns: ColumnDef<QueueItem>[] = [
    { accessorKey: 'label', header: 'Patient' },
    { accessorKey: 'sublabel', header: 'Details', cell: ({ row }) => <span className="text-xs text-muted-foreground">{row.original.sublabel}</span> },
    { accessorKey: 'status', header: 'Status', cell: ({ row }) => <StatusBadge status={row.original.status} /> },
  ];

  const criticalColumns: ColumnDef<CriticalResult>[] = [
    { accessorKey: 'patientName', header: 'Patient' },
    { accessorKey: 'testName', header: 'Test' },
    { accessorKey: 'parameterName', header: 'Parameter' },
    { accessorKey: 'value', header: 'Value', cell: ({ row }) => <span className="font-bold text-red-600">{row.original.value}</span> },
    { accessorKey: 'referenceRange', header: 'Reference' },
    { id: 'actions', header: '', cell: ({ row }) => (
      <Button size="sm" variant="outline" onClick={() => acknowledgeMutation.mutate(row.original.id)}>
        <Bell className="mr-1 h-3 w-3" /> Acknowledge
      </Button>
    )},
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader title="Dashboard" subtitle="Real-time laboratory overview" />

      {/* Stats Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat) => (
          <Card key={stat.label} className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => {
            if (stat.label.includes('Sample')) navigate('/lab/samples');
            else if (stat.label.includes('Order')) navigate('/lab/orders');
            else if (stat.label.includes('Verification')) navigate('/lab/results');
          }}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="mt-1 text-3xl font-bold">{stat.value}</p>
                  <div className={cn('mt-1 flex items-center gap-1 text-xs', stat.change >= 0 ? 'text-green-600' : 'text-red-600')}>
                    {stat.change >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                    {Math.abs(stat.change)}% vs yesterday
                  </div>
                </div>
                <div className={cn('rounded-lg p-3', stat.color)}>
                  <stat.icon className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Critical Results */}
      {unacknowledged.length > 0 && (
        <Card className="border-red-200 bg-red-50/30">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base text-red-700">
              <AlertTriangle className="h-5 w-5 animate-pulse-critical" />
              Critical Results – Requires Attention ({unacknowledged.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <DataTable columns={criticalColumns} data={unacknowledged} compact />
          </CardContent>
        </Card>
      )}

      {/* Queue Tables */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Sample Queue</CardTitle>
          </CardHeader>
          <CardContent>
            <DataTable columns={queueColumns} data={sampleQueue || []} isLoading={sqLoading} compact emptyMessage="No pending samples" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Processing Queue</CardTitle>
          </CardHeader>
          <CardContent>
            <DataTable columns={queueColumns} data={processingQueue || []} isLoading={pqLoading} compact emptyMessage="No samples in process" />
          </CardContent>
        </Card>
      </div>

      {/* Workload Chart */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Daily Workload (Last 7 Days)</CardTitle>
        </CardHeader>
        <CardContent>
          {wlLoading ? (
            <div className="h-[300px] flex items-center justify-center"><LoadingSkeleton variant="card" /></div>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={workload}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="orders" name="Orders" fill="hsl(217.2, 91.2%, 59.8%)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="completed" name="Completed" fill="hsl(142, 71%, 45%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
