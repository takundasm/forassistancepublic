import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { tickets } from '@/data/mock';
import { TicketStatus } from '@/types';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import { StatusBadge, PriorityBadge, SlaCountdown } from '@/components/TicketBadges';
import { Search, Filter } from 'lucide-react';

const statuses: (TicketStatus | 'All')[] = ['All', 'New', 'Assigned', 'In Progress', 'Waiting', 'Resolved'];

const CentralInbox = () => {
  const [activeStatus, setActiveStatus] = useState<TicketStatus | 'All'>('All');
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const filtered = tickets.filter(t => {
    if (activeStatus !== 'All' && t.status !== activeStatus) return false;
    if (search) {
      const q = search.toLowerCase();
      return t.number.toLowerCase().includes(q) || t.subject.toLowerCase().includes(q) || t.requesterEmail.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Central Inbox</h1>
        <Button onClick={() => navigate('/new-ticket')}>+ New Ticket</Button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1 bg-muted rounded-lg p-1 w-fit">
        {statuses.map(s => (
          <button key={s} onClick={() => setActiveStatus(s)}
            className={`px-3 py-1.5 text-sm rounded-md font-medium transition-colors ${activeStatus === s ? 'bg-card shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'}`}>
            {s}
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search by ticket #, email, keywords..." className="pl-9" value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      {/* Table */}
      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[130px]">#</TableHead>
              <TableHead>Subject</TableHead>
              <TableHead>Requester</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Assignee</TableHead>
              <TableHead>SLA Due</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow><TableCell colSpan={7} className="text-center py-8 text-muted-foreground">No tickets found</TableCell></TableRow>
            ) : filtered.map(t => (
              <TableRow key={t.id} className="cursor-pointer hover:bg-muted/50" onClick={() => navigate(`/tickets/${t.id}`)}>
                <TableCell className="font-mono text-sm font-medium text-primary">{t.number}</TableCell>
                <TableCell className="font-medium">{t.subject}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{t.requesterEmail}</TableCell>
                <TableCell><PriorityBadge priority={t.priority} /></TableCell>
                <TableCell><StatusBadge status={t.status} /></TableCell>
                <TableCell className="text-sm">{t.assigneeName}</TableCell>
                <TableCell><SlaCountdown slaDueAt={t.slaDueAt} status={t.status} /></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default CentralInbox;
