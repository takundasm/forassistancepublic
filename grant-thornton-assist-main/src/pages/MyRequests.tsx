import { useState } from 'react'; //new
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { tickets as initialTickets } from '@/data/mock';
import { Ticket } from '@/types'; //new
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import { StatusBadge, SlaCountdown } from '@/components/TicketBadges';
import { Button } from '@/components/ui/button';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

const CANCELLABLE_STATUSES = ['New', 'Assigned'];

const MyRequests = () => {
  const { user } = useAuth();
  const navigate = useNavigate(); //new


const [ticketList, setTicketList] = useState<Ticket[]>(
    // This is the initial value - filter once on load for this user
    //new
    initialTickets.filter(
      t => t.requesterId === user?.id || t.requesterEmail === user?.email
    )
  );

    const cancelTicket = (ticketId: string) => {
      setTicketList(currentList =>

        currentList.map(t =>
        t.id === ticketId
          ? {
              ...t,                              // keep all existing fields
              status: 'Cancelled' as any,        // override status
              updatedAt: new Date().toISOString(), // update timestamp
              closedAt: new Date().toISOString(),  // set closed time
            }
          : t  // for all other tickets, return them unchanged
      )
    );
  } 

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">My Requests</h1>
          <p className="text-muted-foreground">Track your submitted tickets</p>
        </div>
        <Button onClick={() => navigate('/new-ticket')}>+ New Request</Button>
      </div>

      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[130px]">#</TableHead>
              <TableHead>Subject</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>SLA Due / Resolved</TableHead>
              <TableHead>Last Update</TableHead>
              {/* New column header for actions */}
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {ticketList.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                  No tickets submitted yet
                </TableCell>
              </TableRow>
            ) : (
              ticketList.map(t => (
                <TableRow
                  key={t.id}
                  className="cursor-pointer hover:bg-muted/50"
                  onClick={() => navigate(`/tickets/${t.id}`)}
                >
                  <TableCell className="font-mono text-sm font-medium text-primary">
                    {t.number}
                  </TableCell>
                  <TableCell className="font-medium">{t.subject}</TableCell>
                  <TableCell>
                    <StatusBadge status={t.status} />
                  </TableCell>
                  <TableCell>
                    {t.status === 'Resolved' || t.status === 'Closed' || t.status === ('Cancelled' as any)
                      ? (
                        <span className="text-sm text-muted-foreground">
                          {t.closedAt ? new Date(t.closedAt).toLocaleDateString() : 'Resolved'}
                        </span>
                      ) : (
                        <SlaCountdown slaDueAt={t.slaDueAt} status={t.status} />
                      )}
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {new Date(t.updatedAt).toLocaleString()}
                  </TableCell>

                  {/* ============================================================
                      ACTIONS CELL
                      ============================================================
                      We stop the row's onClick from firing when clicking the
                      Cancel button using `e.stopPropagation()`. Without this,
                      clicking Cancel would ALSO navigate to the ticket detail.
                      ============================================================ */}
                  <TableCell onClick={e => e.stopPropagation()}>

                    {/* ============================================================
                        CONDITIONAL RENDERING with &&
                        ============================================================
                        `CANCELLABLE_STATUSES.includes(t.status) && <AlertDialog>`
                        means: "Only render the AlertDialog if this ticket's
                        status is in the cancellable list"
                        
                        If the ticket is already Resolved/Closed/Cancelled,
                        this renders nothing (null) - no button shown.
                        ============================================================ */}
                    {CANCELLABLE_STATUSES.includes(t.status) && (
                      // AlertDialog handles the "Are you sure?" popup
                      // It manages its own open/close state internally
                      <AlertDialog>
                        {/* Trigger wraps your button - clicking it opens the dialog */}
                        <AlertDialogTrigger asChild>
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-destructive border-destructive hover:bg-destructive hover:text-white"
                          >
                            Cancel
                          </Button>
                        </AlertDialogTrigger>

                        {/* The popup content */}
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Cancel this ticket?</AlertDialogTitle>
                            <AlertDialogDescription>
                              Are you sure you want to cancel ticket <strong>{t.number}</strong>?
                              This will notify IT that the issue is resolved and no further
                              action is needed. This cannot be undone.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            {/* AlertDialogCancel closes the dialog - does nothing else */}
                            <AlertDialogCancel>Keep Ticket</AlertDialogCancel>

                            {/* AlertDialogAction is the confirm button */}
                            {/* onClick calls our cancelTicket function with this ticket's id */}
                            <AlertDialogAction
                              className="bg-destructive hover:bg-destructive/90"
                              onClick={() => cancelTicket(t.id)}
                            >
                              Yes, Cancel Ticket
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    )}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default MyRequests;
