import { User, Ticket, TicketActivity, Category, ArchivedTicket } from '@/types';

export const users: User[] = [
  { id: '1', name: 'Sarah Johnson', email: 'sarah.johnson@snggt.co.za', role: 'requester', department: 'People & Culture' },
  { id: '2', name: 'Mandla Nkosi', email: 'mandla.nkosi@snggt.co.za', role: 'technician', department: 'IT' },
  { id: '3', name: 'Admin User', email: 'admin@snggt.co.za', role: 'admin', department: 'IT' },
  { id: '4', name: 'Thandi Moyo', email: 'thandi.moyo@snggt.co.za', role: 'requester', department: 'People & Culture' },
];

export const categories: Category[] = [
  { id: '1', name: 'Password Reset' },
  { id: '2', name: 'Software Install' },
  { id: '3', name: 'Hardware Issue' },
  { id: '4', name: 'Access Request' },
  { id: '5', name: 'Email Issue' },
  { id: '6', name: 'Network Issue' },
  { id: '7', name: 'Other' },
];

const now = new Date();
const hours = (h: number) => new Date(now.getTime() + h * 3600000).toISOString();
const ago = (h: number) => new Date(now.getTime() - h * 3600000).toISOString();

export const tickets: Ticket[] = [
  {
    id: '1', number: 'IT-2026-00184', subject: 'Password Reset', description: 'Unable to reset my Active Directory password. Getting error "Password does not meet complexity requirements" even though I am following the guidelines.',
    requesterId: '1', requesterName: 'Sarah Johnson', requesterEmail: 'sarah.johnson@snggt.co.za',
    categoryId: '1', categoryName: 'Password Reset', priority: 'Medium', status: 'Assigned',
    assigneeId: '2', assigneeName: 'Mandla Nkosi', slaDueAt: hours(23), createdAt: ago(1), updatedAt: ago(1),
  },
  {
    id: '2', number: 'IT-2026-00185', subject: 'Install Adobe Acrobat Pro', description: 'Need Adobe Acrobat Pro installed for document editing and PDF management.',
    requesterId: '4', requesterName: 'Thandi Moyo', requesterEmail: 'thandi.moyo@snggt.co.za',
    categoryId: '2', categoryName: 'Software Install', priority: 'Low', status: 'In Progress',
    assigneeId: '2', assigneeName: 'Mandla Nkosi', slaDueAt: hours(18), createdAt: ago(6), updatedAt: ago(3),
  },
  {
    id: '3', number: 'IT-2026-00186', subject: 'Laptop screen flickering', description: 'My laptop screen has been flickering intermittently since this morning. Dell Latitude 5520.',
    requesterId: '1', requesterName: 'Sarah Johnson', requesterEmail: 'sarah.johnson@snggt.co.za',
    categoryId: '3', categoryName: 'Hardware Issue', priority: 'High', status: 'New',
    assigneeId: '2', assigneeName: 'Mandla Nkosi', slaDueAt: hours(2), createdAt: ago(22), updatedAt: ago(22),
  },
  {
    id: '4', number: 'IT-2026-00187', subject: 'SharePoint access for new joiner', description: 'Please grant access to the HR SharePoint site for new employee James Dlamini.',
    requesterId: '4', requesterName: 'Thandi Moyo', requesterEmail: 'thandi.moyo@snggt.co.za',
    categoryId: '4', categoryName: 'Access Request', priority: 'Medium', status: 'Waiting',
    assigneeId: '2', assigneeName: 'Mandla Nkosi', slaDueAt: hours(10), createdAt: ago(14), updatedAt: ago(5),
  },
  {
    id: '5', number: 'IT-2026-00183', subject: 'Outlook not syncing', description: 'Outlook desktop client stopped syncing emails since yesterday. Web version works fine.',
    requesterId: '1', requesterName: 'Sarah Johnson', requesterEmail: 'sarah.johnson@snggt.co.za',
    categoryId: '5', categoryName: 'Email Issue', priority: 'Medium', status: 'Resolved',
    assigneeId: '2', assigneeName: 'Mandla Nkosi', slaDueAt: ago(2), createdAt: ago(26), updatedAt: ago(2),
    resolutionSummary: 'Cleared Outlook cache and recreated the email profile. Syncing restored.',
  },
];

export const activities: TicketActivity[] = [
  { id: '1', ticketId: '1', type: 'system', content: 'Ticket created', userId: '1', userName: 'System', createdAt: ago(1), internal: false },
  { id: '2', ticketId: '1', type: 'system', content: 'Auto-assigned to Mandla Nkosi', userId: '0', userName: 'System', createdAt: ago(1), internal: false },
  { id: '3', ticketId: '1', type: 'system', content: 'Acknowledgement email sent to sarah.johnson@snggt.co.za', userId: '0', userName: 'System', createdAt: ago(1), internal: false },
  { id: '4', ticketId: '1', type: 'system', content: '3-hour reminder sent to Mandla Nkosi', userId: '0', userName: 'System', createdAt: ago(0.5), internal: false },
  { id: '5', ticketId: '2', type: 'system', content: 'Ticket created', userId: '4', userName: 'System', createdAt: ago(6), internal: false },
  { id: '6', ticketId: '2', type: 'status_change', content: 'Status changed to In Progress', userId: '2', userName: 'Mandla Nkosi', createdAt: ago(3), internal: false },
  { id: '7', ticketId: '2', type: 'note', content: 'Downloading Adobe Acrobat Pro installer. Will schedule remote install.', userId: '2', userName: 'Mandla Nkosi', createdAt: ago(2), internal: true },
];

export const archivedTickets: ArchivedTicket[] = [
  {
    id: '10', number: 'IT-2026-00170', subject: 'VPN connection issue', description: 'Cannot connect to company VPN from home.',
    requesterId: '1', requesterName: 'Sarah Johnson', requesterEmail: 'sarah.johnson@snggt.co.za',
    categoryId: '6', categoryName: 'Network Issue', priority: 'High', status: 'Closed',
    assigneeId: '2', assigneeName: 'Mandla Nkosi', slaDueAt: ago(168), createdAt: ago(200), updatedAt: ago(170),
    closedAt: ago(170), retainUntil: new Date(now.getTime() + 150 * 24 * 3600000).toISOString(),
    resolutionSummary: 'Updated VPN client to latest version and reconfigured connection profile.',
  },
  {
    id: '11', number: 'IT-2026-00165', subject: 'New laptop setup', description: 'Setup new Dell laptop for employee.',
    requesterId: '4', requesterName: 'Thandi Moyo', requesterEmail: 'thandi.moyo@snggt.co.za',
    categoryId: '3', categoryName: 'Hardware Issue', priority: 'Medium', status: 'Closed',
    assigneeId: '2', assigneeName: 'Mandla Nkosi', slaDueAt: ago(300), createdAt: ago(350), updatedAt: ago(310),
    closedAt: ago(310), retainUntil: new Date(now.getTime() + 100 * 24 * 3600000).toISOString(),
    resolutionSummary: 'Laptop configured with standard SOE image, domain joined, and software installed.',
  },
];

let ticketSequence = 188;
export const generateTicketNumber = (): string => {
  const year = new Date().getFullYear();
  const seq = String(ticketSequence++).padStart(5, '0');
  return `IT-${year}-${seq}`;
};
