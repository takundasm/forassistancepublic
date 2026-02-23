import { Ticket, TicketStatus } from '@/types';
import { Badge } from '@/components/ui/badge';
import { useSlaClock } from '@/hooks/useSlaClock';
import { cn } from '@/lib/utils';

const statusStyles: Record<TicketStatus, string> = {
  New: 'bg-blue-100 text-blue-700',
  Assigned: 'bg-purple-100 text-purple-700',
  'In Progress': 'bg-amber-100 text-amber-700',
  Waiting: 'bg-orange-100 text-orange-700',
  Resolved: 'bg-green-100 text-green-700',
  Closed: 'bg-gray-100 text-gray-600',
};

const priorityStyles: Record<string, string> = {
  Low: 'bg-gray-100 text-gray-600',
  Medium: 'bg-blue-100 text-blue-700',
  High: 'bg-orange-100 text-orange-700',
  Critical: 'bg-red-100 text-red-700',
};

export const StatusBadge = ({ status }: { status: TicketStatus }) => (
  <span className={cn('inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium', statusStyles[status])}>
    {status}
  </span>
);

export const PriorityBadge = ({ priority }: { priority: string }) => (
  <span className={cn('inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium', priorityStyles[priority])}>
    {priority}
  </span>
);

export const SlaCountdown = ({ slaDueAt, status }: { slaDueAt: string; status: TicketStatus }) => {
  const sla = useSlaClock(slaDueAt);
  if (status === 'Closed' || status === 'Resolved') return <span className="text-sm text-muted-foreground">—</span>;
  return (
    <span className={cn('inline-flex items-center px-2 py-0.5 rounded text-xs font-mono font-medium', sla.bgColor, sla.color)}>
      {sla.text}
    </span>
  );
};
