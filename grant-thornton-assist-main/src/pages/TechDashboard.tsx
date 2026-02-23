import { useNavigate } from 'react-router-dom';
import { tickets } from '@/data/mock';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import { StatusBadge, PriorityBadge, SlaCountdown } from '@/components/TicketBadges';
import { Button } from '@/components/ui/button';
import { Bell, Clock, AlertTriangle } from 'lucide-react';

const TechDashboard = () => {
  const navigate = useNavigate();
  const myTickets = tickets.filter(t => t.assigneeId === '2' && t.status !== 'Closed');
  const openTickets = myTickets.filter(t => !['Resolved', 'Closed'].includes(t.status));

  // Find the next reminder ticket
  const nextReminder = openTickets.sort((a, b) => new Date(a.slaDueAt).getTime() - new Date(b.slaDueAt).getTime())[0];

  const stats = [
    { label: 'Open Tickets', value: openTickets.length, icon: Clock },
    { label: 'Urgent (< 2h)', value: openTickets.filter(t => (new Date(t.slaDueAt).getTime() - Date.now()) < 2 * 3600000).length, icon: AlertTriangle },
    { label: 'Resolved Today', value: myTickets.filter(t => t.status === 'Resolved').length, icon: Bell },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">My Tickets</h1>

      {/* Reminder Banner */}
      {nextReminder && (
        <div className="flex items-center gap-3 bg-accent border border-primary/20 rounded-lg px-4 py-3">
          <Bell className="h-5 w-5 text-primary" />
          <span className="text-sm">
            <strong>Next reminder</strong> for <span className="font-mono text-primary">{nextReminder.number}</span> — {nextReminder.subject}
          </span>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map(s => (
          <Card key={s.label} className="border-0 shadow-sm">
            <CardContent className="pt-4 pb-4 flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10"><s.icon className="h-5 w-5 text-primary" /></div>
              <div>
                <p className="text-2xl font-bold">{s.value}</p>
                <p className="text-sm text-muted-foreground">{s.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Tickets Table */}
      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[130px]">#</TableHead>
              <TableHead>Subject</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Last Update</TableHead>
              <TableHead>SLA Due</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {myTickets.map(t => (
              <TableRow key={t.id}>
                <TableCell className="font-mono text-sm font-medium text-primary">{t.number}</TableCell>
                <TableCell className="font-medium">{t.subject}</TableCell>
                <TableCell><PriorityBadge priority={t.priority} /></TableCell>
                <TableCell><StatusBadge status={t.status} /></TableCell>
                <TableCell className="text-sm text-muted-foreground">{new Date(t.updatedAt).toLocaleDateString()}</TableCell>
                <TableCell><SlaCountdown slaDueAt={t.slaDueAt} status={t.status} /></TableCell>
                <TableCell>
                  <Button size="sm" variant="ghost" onClick={() => navigate(`/tickets/${t.id}`)}>Open</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default TechDashboard;
