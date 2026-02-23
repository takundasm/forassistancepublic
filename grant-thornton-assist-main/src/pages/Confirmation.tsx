import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2, Clock, User } from 'lucide-react';
import { Ticket } from '@/types';

const Confirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const ticket = (location.state as { ticket?: Ticket })?.ticket;

  if (!ticket) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center space-y-2">
          <p className="text-muted-foreground">No ticket data found.</p>
          <Button onClick={() => navigate('/new-ticket')}>Create a Ticket</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto mt-12 space-y-6">
      <Card className="border-0 shadow-lg shadow-primary/5">
        <CardContent className="pt-8 pb-8 text-center space-y-6">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-600">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <div className="space-y-1">
            <h1 className="text-2xl font-bold">Thank you!</h1>
            <p className="text-muted-foreground">Your ticket has been created.</p>
          </div>

          <div className="bg-muted rounded-xl p-5 space-y-3 text-left">
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Reference</span>
              <span className="font-mono font-semibold text-primary">{ticket.number}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground flex items-center gap-1"><User className="h-3 w-3" />Assigned to</span>
              <span className="font-medium">{ticket.assigneeName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground flex items-center gap-1"><Clock className="h-3 w-3" />Target</span>
              <span className="font-medium">Resolved within 24 hours</span>
            </div>
          </div>

          <div className="flex gap-3">
            <Button variant="outline" className="flex-1" onClick={() => navigate('/my-requests')}>View My Requests</Button>
            <Button className="flex-1" onClick={() => navigate('/new-ticket')}>Create Another Ticket</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Confirmation;
