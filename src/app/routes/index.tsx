import { createBrowserRouter, Navigate } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { LoadingSkeleton } from '@/shared/components/custom/LoadingSkeleton';

// Lazy-loaded pages
const LabLayout = lazy(() => import('@/features/laboratory/components/layout/LabLayout').then((m) => ({ default: m.LabLayout })));
const DashboardPage = lazy(() => import('@/features/laboratory/pages/DashboardPage'));
const OrdersPage = lazy(() => import('@/features/laboratory/pages/OrdersPage'));
const SamplesPage = lazy(() => import('@/features/laboratory/pages/SamplesPage'));
const ResultsPage = lazy(() => import('@/features/laboratory/pages/ResultsPage'));
const ReportsPage = lazy(() => import('@/features/laboratory/pages/ReportsPage'));
const TestManagementPage = lazy(() => import('@/features/laboratory/pages/TestManagementPage'));

function SuspenseWrapper({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<div className="p-6"><LoadingSkeleton variant="card" /></div>}>{children}</Suspense>;
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/lab" replace />,
  },
  {
    path: '/lab',
    element: <SuspenseWrapper><LabLayout /></SuspenseWrapper>,
    children: [
      { index: true, element: <SuspenseWrapper><DashboardPage /></SuspenseWrapper> },
      { path: 'orders', element: <SuspenseWrapper><OrdersPage /></SuspenseWrapper> },
      { path: 'samples', element: <SuspenseWrapper><SamplesPage /></SuspenseWrapper> },
      { path: 'results', element: <SuspenseWrapper><ResultsPage /></SuspenseWrapper> },
      { path: 'reports', element: <SuspenseWrapper><ReportsPage /></SuspenseWrapper> },
      { path: 'tests', element: <SuspenseWrapper><TestManagementPage /></SuspenseWrapper> },
    ],
  },
]);
