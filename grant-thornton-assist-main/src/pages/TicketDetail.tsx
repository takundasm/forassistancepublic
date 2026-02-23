import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { tickets, activities } from '@/data/mock';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { StatusBadge, PriorityBadge, SlaCountdown } from '@/components/TicketBadges';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, Clock, Mail, User, Tag, MessageSquare, FileText, Wrench } from 'lucide-react';

const TicketDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const ticket = tickets.find(t => t.id === id);
  const ticketActivities = activities.filter(a => a.ticketId === id);

  const [workNote, setWorkNote] = useState('');
  const [resolutionSummary, setResolutionSummary] = useState('');
  const [showResolve, setShowResolve] = useState(false);

  if (!ticket) return (
    <div className="flex items-center justify-center h-64">
      <p className="text-muted-foreground">Ticket not found.</p>
    </div>
  );

  const isTech = user?.role === 'technician' || user?.role === 'admin';

  const handleStatusChange = (status: string) => {
    ticket.status = status as any;
    ticket.updatedAt = new Date().toISOString();
    activities.push({
      id: String(Date.now()), ticketId: ticket.id, type: 'status_change',
      content: `Status changed to ${status}`, userId: user?.id || '', userName: user?.name || '',
      createdAt: new Date().toISOString(), internal: false,
    });
    navigate(0); // refresh
  };

  const handleAddNote = () => {
    if (!workNote.trim()) return;
    activities.push({
      id: String(Date.now()), ticketId: ticket.id, type: 'note',
      content: workNote, userId: user?.id || '', userName: user?.name || '',
      createdAt: new Date().toISOString(), internal: true,
    });
    setWorkNote('');
    navigate(0);
  };

  const handleResolve = () => {
    if (!resolutionSummary.trim()) return;
    ticket.status = 'Resolved';
    ticket.resolutionSummary = resolutionSummary;
    ticket.updatedAt = new Date().toISOString();
    activities.push({
      id: String(Date.now()), ticketId: ticket.id, type: 'system',
      content: `Ticket resolved. Summary: ${resolutionSummary}`, userId: user?.id || '', userName: user?.name || '',
      createdAt: new Date().toISOString(), internal: false,
    });
    navigate(0);
  };

  const handleClose = () => {
    ticket.status = 'Closed';
    ticket.closedAt = new Date().toISOString();
    ticket.updatedAt = new Date().toISOString();
    navigate('/dashboard');
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="gap-1">
        <ArrowLeft className="h-4 w-4" /> Back
      </Button>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <span className="font-mono text-primary">{ticket.number}</span>
          </h1>
          <p className="text-lg font-medium mt-1">{ticket.subject}</p>
        </div>
        <div className="flex items-center gap-2">
          <StatusBadge status={ticket.status} />
          <PriorityBadge priority={ticket.priority} />
          <SlaCountdown slaDueAt={ticket.slaDueAt} status={ticket.status} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-4">
          {/* Description */}
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-base flex items-center gap-2"><FileText className="h-4 w-4" />Description</CardTitle></CardHeader>
            <CardContent><p className="text-sm whitespace-pre-wrap">{ticket.description}</p></CardContent>
          </Card>

          {/* Timeline */}
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-base flex items-center gap-2"><Clock className="h-4 w-4" />Activity Timeline</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-4">
                {ticketActivities.map(a => (
                  <div key={a.id} className="flex gap-3">
                    <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${a.type === 'note' ? 'bg-amber-400' : a.type === 'status_change' ? 'bg-primary' : 'bg-muted-foreground'}`} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">{a.userName}</span>
                        {a.internal && <span className="text-xs bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded">Internal</span>}
                        <span className="text-xs text-muted-foreground ml-auto">{new Date(a.createdAt).toLocaleString()}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-0.5">{a.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Technician Actions */}
          {isTech && (
            <Card>
              <CardHeader className="pb-2"><CardTitle className="text-base flex items-center gap-2"><Wrench className="h-4 w-4" />Actions</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                {/* Work Note */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Add Work Note (internal)</label>
                  <Textarea placeholder="Add internal notes..." value={workNote} onChange={e => setWorkNote(e.target.value)} rows={3} />
                  <Button size="sm" variant="outline" onClick={handleAddNote} disabled={!workNote.trim()}>Add Note</Button>
                </div>
                <Separator />
                {/* Status Actions */}
                <div className="flex flex-wrap gap-2">
                  {ticket.status === 'Assigned' && <Button size="sm" onClick={() => handleStatusChange('In Progress')}>Start Work</Button>}
                  {ticket.status === 'In Progress' && <Button size="sm" variant="outline" onClick={() => handleStatusChange('Waiting')}>Set Waiting</Button>}
                  {!['Resolved', 'Closed'].includes(ticket.status) && (
                    <Button size="sm" variant="outline" onClick={() => setShowResolve(!showResolve)}>Resolve</Button>
                  )}
                  {ticket.status === 'Resolved' && <Button size="sm" variant="destructive" onClick={handleClose}>Close Ticket</Button>}
                </div>

                {showResolve && (
                  <div className="space-y-2 bg-accent rounded-lg p-4">
                    <label className="text-sm font-medium">Resolution Summary *</label>
                    <Textarea placeholder="Describe how the issue was resolved..." value={resolutionSummary} onChange={e => setResolutionSummary(e.target.value)} rows={3} />
                    <div className="flex gap-2">
                      <Button size="sm" onClick={handleResolve} disabled={!resolutionSummary.trim()}>Submit Resolution</Button>
                      <Button size="sm" variant="ghost" onClick={() => setShowResolve(false)}>Cancel</Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <Card>
            <CardContent className="pt-4 space-y-3">
              <div className="flex items-center gap-2 text-sm"><User className="h-4 w-4 text-muted-foreground" /><span className="text-muted-foreground">Requester:</span></div>
              <p className="text-sm font-medium">{ticket.requesterName}</p>
              <p className="text-sm text-muted-foreground">{ticket.requesterEmail}</p>
              <Separator />
              <div className="flex items-center gap-2 text-sm"><Tag className="h-4 w-4 text-muted-foreground" /><span className="text-muted-foreground">Category:</span></div>
              <p className="text-sm font-medium">{ticket.categoryName}</p>
              <Separator />
              <div className="flex items-center gap-2 text-sm"><User className="h-4 w-4 text-muted-foreground" /><span className="text-muted-foreground">Assignee:</span></div>
              <p className="text-sm font-medium">{ticket.assigneeName}</p>
              <Separator />
              <div className="flex items-center gap-2 text-sm"><Clock className="h-4 w-4 text-muted-foreground" /><span className="text-muted-foreground">Created:</span></div>
              <p className="text-sm">{new Date(ticket.createdAt).toLocaleString()}</p>
              {ticket.resolutionSummary && (
                <>
                  <Separator />
                  <div className="flex items-center gap-2 text-sm"><MessageSquare className="h-4 w-4 text-muted-foreground" /><span className="text-muted-foreground">Resolution:</span></div>
                  <p className="text-sm bg-green-50 rounded p-2 text-green-800">{ticket.resolutionSummary}</p>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default TicketDetail;
