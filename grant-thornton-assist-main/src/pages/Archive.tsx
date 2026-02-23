import { useState } from 'react';
import { archivedTickets } from '@/data/mock';
import { Input } from '@/components/ui/input';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Search, Download, Archive as ArchiveIcon } from 'lucide-react';

const Archive = () => {
  const [search, setSearch] = useState('');

  const filtered = archivedTickets.filter(t => {
    if (!search) return true;
    const q = search.toLowerCase();
    return t.number.toLowerCase().includes(q) || t.subject.toLowerCase().includes(q) || t.requesterEmail.toLowerCase().includes(q);
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2"><ArchiveIcon className="h-6 w-6" />Archive</h1>
          <p className="text-muted-foreground">Tickets retained for 6 months from closure date</p>
        </div>
        <Button variant="outline" size="sm" className="gap-1"><Download className="h-4 w-4" />Export PDF</Button>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search by ticket #, email, keywords..." className="pl-9" value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[130px]">#</TableHead>
              <TableHead>Subject</TableHead>
              <TableHead>Requester</TableHead>
              <TableHead>Closed On</TableHead>
              <TableHead>Retain Until</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow><TableCell colSpan={5} className="text-center py-8 text-muted-foreground">No archived tickets found</TableCell></TableRow>
            ) : filtered.map(t => (
              <TableRow key={t.id}>
                <TableCell className="font-mono text-sm font-medium text-primary">{t.number}</TableCell>
                <TableCell className="font-medium">{t.subject}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{t.requesterEmail}</TableCell>
                <TableCell className="text-sm">{new Date(t.closedAt).toLocaleDateString()}</TableCell>
                <TableCell className="text-sm">{new Date(t.retainUntil).toLocaleDateString()}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default Archive;
