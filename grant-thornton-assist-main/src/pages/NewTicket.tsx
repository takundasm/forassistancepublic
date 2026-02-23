import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { categories, generateTicketNumber, tickets } from '@/data/mock';
import { Ticket, TicketPriority } from '@/types';
import { Clock, Paperclip, AlertCircle } from 'lucide-react';

const NewTicket = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [categoryId, setCategoryId] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<TicketPriority>('Medium');
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!categoryId) e.category = 'Please select a request type';
    if (!description.trim()) e.description = 'Description is required';
    if (description.length > 1000) e.description = 'Description must be under 1000 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const cat = categories.find(c => c.id === categoryId)!;
    const number = generateTicketNumber();
    const now = new Date().toISOString();
    const newTicket: Ticket = {
      id: String(Date.now()), number, subject: cat.name, description,
      requesterId: user?.id || '1', requesterName: user?.name || 'User', requesterEmail: user?.email || '',
      categoryId, categoryName: cat.name, priority, status: 'Assigned',
      assigneeId: '2', assigneeName: 'Mandla Nkosi',
      slaDueAt: new Date(Date.now() + 24 * 3600000).toISOString(),
      createdAt: now, updatedAt: now,
    };
    tickets.unshift(newTicket);
    navigate('/confirmation', { state: { ticket: newTicket } });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    const valid = selected.filter(f => f.size <= 10 * 1024 * 1024);
    setFiles(prev => [...prev, ...valid]);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold">New Support Request</h1>
        <p className="text-muted-foreground">Submit a ticket to IT support</p>
      </div>

      <Card>
        <CardHeader className="pb-4">
          <div className="flex items-center gap-2 text-sm text-primary bg-accent rounded-lg px-3 py-2">
            <Clock className="h-4 w-4" />
            <span>Target resolution within <strong>24 hours</strong></span>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <Label>Common Request Type *</Label>
              <Select value={categoryId} onValueChange={v => { setCategoryId(v); setErrors(p => ({ ...p, category: '' })); }}>
                <SelectTrigger><SelectValue placeholder="Select a request type" /></SelectTrigger>
                <SelectContent>
                  {categories.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                </SelectContent>
              </Select>
              {errors.category && <p className="text-sm text-destructive flex items-center gap-1"><AlertCircle className="h-3 w-3" />{errors.category}</p>}
            </div>

            <div className="space-y-1.5">
              <Label>Priority</Label>
              <Select value={priority} onValueChange={v => setPriority(v as TicketPriority)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {(['Low', 'Medium', 'High', 'Critical'] as TicketPriority[]).map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label>Description *</Label>
              <Textarea placeholder="Describe your issue in detail..." value={description} onChange={e => { setDescription(e.target.value); setErrors(p => ({ ...p, description: '' })); }} rows={5} />
              <div className="flex justify-between text-xs text-muted-foreground">
                {errors.description ? <p className="text-destructive flex items-center gap-1"><AlertCircle className="h-3 w-3" />{errors.description}</p> : <span />}
                <span>{description.length}/1000</span>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label>Attachments</Label>
              <div className="border border-dashed rounded-lg p-4 text-center">
                <Paperclip className="h-5 w-5 mx-auto mb-1 text-muted-foreground" />
                <p className="text-sm text-muted-foreground mb-2">Drag files here or click to browse</p>
                <Input type="file" className="hidden" id="file-upload" multiple accept=".pdf,.png,.jpg,.jpeg,.docx" onChange={handleFileChange} />
                <Button type="button" variant="outline" size="sm" onClick={() => document.getElementById('file-upload')?.click()}>Browse Files</Button>
                <p className="text-xs text-muted-foreground mt-1">PDF, PNG, JPG, DOCX — max 10 MB each</p>
              </div>
              {files.length > 0 && (
                <div className="space-y-1">{files.map((f, i) => (
                  <div key={i} className="flex items-center justify-between text-sm bg-muted rounded px-3 py-1.5">
                    <span className="truncate">{f.name}</span>
                    <Button type="button" variant="ghost" size="sm" className="h-6 text-xs" onClick={() => setFiles(prev => prev.filter((_, j) => j !== i))}>Remove</Button>
                  </div>
                ))}</div>
              )}
            </div>

            <div className="space-y-1.5">
              <Label>Contact Email</Label>
              <Input value={user?.email || ''} disabled className="bg-muted" />
            </div>

            <Button type="submit" className="w-full" size="lg">Submit Ticket</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default NewTicket;
