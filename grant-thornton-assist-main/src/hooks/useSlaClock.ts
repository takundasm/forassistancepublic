import { useMemo } from 'react';

export const useSlaClock = (slaDueAt: string) => {
  return useMemo(() => {
    const due = new Date(slaDueAt).getTime();
    const now = Date.now();
    const diff = due - now;

    if (diff <= 0) return { text: 'Overdue', color: 'text-destructive', bgColor: 'bg-destructive/10', urgent: true };

    const hours = Math.floor(diff / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    const text = `${hours}h ${minutes}m`;

    if (hours < 2) return { text, color: 'text-destructive', bgColor: 'bg-destructive/10', urgent: true };
    if (hours < 6) return { text, color: 'text-warning', bgColor: 'bg-warning/10', urgent: false };
    return { text, color: 'text-green-600', bgColor: 'bg-green-50', urgent: false };
  }, [slaDueAt]);
};
