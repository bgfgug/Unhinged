import { cn } from '@/shared/lib/utils';

type StatusType =
  | 'ORDERED' | 'SAMPLE_COLLECTED' | 'IN_PROCESS' | 'COMPLETED'
  | 'VERIFIED' | 'RELEASED' | 'CANCELLED'
  | 'PENDING' | 'COLLECTED' | 'RECEIVED' | 'REJECTED'
  | 'ENTERED' | 'CRITICAL'
  | 'ROUTINE' | 'URGENT' | 'STAT';

const STATUS_CONFIG: Record<string, { color: string; label: string }> = {
  ORDERED: { color: 'bg-blue-100 text-blue-700 border-blue-200', label: 'Ordered' },
  SAMPLE_COLLECTED: { color: 'bg-orange-100 text-orange-700 border-orange-200', label: 'Collected' },
  IN_PROCESS: { color: 'bg-purple-100 text-purple-700 border-purple-200', label: 'In Process' },
  COMPLETED: { color: 'bg-teal-100 text-teal-700 border-teal-200', label: 'Completed' },
  VERIFIED: { color: 'bg-green-100 text-green-700 border-green-200', label: 'Verified' },
  RELEASED: { color: 'bg-emerald-100 text-emerald-700 border-emerald-200', label: 'Released' },
  CANCELLED: { color: 'bg-gray-100 text-gray-500 border-gray-200', label: 'Cancelled' },
  PENDING: { color: 'bg-amber-100 text-amber-700 border-amber-200', label: 'Pending' },
  COLLECTED: { color: 'bg-orange-100 text-orange-700 border-orange-200', label: 'Collected' },
  RECEIVED: { color: 'bg-sky-100 text-sky-700 border-sky-200', label: 'Received' },
  REJECTED: { color: 'bg-red-100 text-red-700 border-red-200', label: 'Rejected' },
  ENTERED: { color: 'bg-indigo-100 text-indigo-700 border-indigo-200', label: 'Entered' },
  CRITICAL: { color: 'bg-red-100 text-red-700 border-red-300 animate-pulse-critical', label: 'Critical' },
  ROUTINE: { color: 'bg-gray-100 text-gray-600 border-gray-200', label: 'Routine' },
  URGENT: { color: 'bg-yellow-100 text-yellow-700 border-yellow-200', label: 'Urgent' },
  STAT: { color: 'bg-red-100 text-red-700 border-red-200', label: 'STAT' },
};

interface StatusBadgeProps {
  status: StatusType | string;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status] || { color: 'bg-gray-100 text-gray-600 border-gray-200', label: status };
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors',
        config.color,
        className
      )}
    >
      {config.label}
    </span>
  );
}
