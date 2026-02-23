export type UserRole = 'requester' | 'technician' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department: string;
}

export type TicketStatus = 'New' | 'Assigned' | 'In Progress' | 'Waiting' | 'Resolved' | 'Closed';
export type TicketPriority = 'Low' | 'Medium' | 'High' | 'Critical';

export type CategoryName =
  | 'Password Reset'
  | 'Software Install'
  | 'Hardware Issue'
  | 'Access Request'
  | 'Email Issue'
  | 'Network Issue'
  | 'Other';

export interface Category {
  id: string;
  name: CategoryName;
}

export interface Ticket {
  id: string;
  number: string;
  subject: string;
  description: string;
  requesterId: string;
  requesterName: string;
  requesterEmail: string;
  categoryId: string;
  categoryName: CategoryName;
  priority: TicketPriority;
  status: TicketStatus;
  assigneeId: string;
  assigneeName: string;
  slaDueAt: string;
  createdAt: string;
  updatedAt: string;
  closedAt?: string;
  resolutionSummary?: string;
}

export interface TicketActivity {
  id: string;
  ticketId: string;
  type: 'system' | 'note' | 'message' | 'status_change';
  content: string;
  userId: string;
  userName: string;
  createdAt: string;
  internal: boolean;
}

export interface Attachment {
  id: string;
  ticketId: string;
  fileName: string;
  fileSize: number;
  fileType: string;
  url: string;
  uploadedAt: string;
}

export interface ArchivedTicket extends Ticket {
  closedAt: string;
  retainUntil: string;
}
