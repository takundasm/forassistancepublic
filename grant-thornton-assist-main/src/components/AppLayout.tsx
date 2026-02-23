import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
  Monitor, Inbox, Plus, LayoutDashboard, FileText,
  Archive, LogOut, ChevronLeft, ChevronRight, User
} from 'lucide-react';
import { useState } from 'react';

interface NavItem {
  label: string;
  path: string;
  icon: React.ElementType;
  roles: string[];
}

const navItems: NavItem[] = [
  { label: 'Central Inbox', path: '/inbox', icon: Inbox, roles: ['admin', 'technician'] },
  { label: 'My Tickets', path: '/dashboard', icon: LayoutDashboard, roles: ['technician'] },
  { label: 'New Ticket', path: '/new-ticket', icon: Plus, roles: ['requester', 'admin'] },
  { label: 'My Requests', path: '/my-requests', icon: FileText, roles: ['requester'] },
  { label: 'Archive', path: '/archive', icon: Archive, roles: ['admin', 'technician'] },
];

const AppLayout = ({ children }: { children: React.ReactNode }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const visibleNav = navItems.filter(item => user && item.roles.includes(user.role));

  return (
    <div className="min-h-screen flex bg-background">
      {/* Sidebar */}
      <aside className={cn(
        'flex flex-col bg-sidebar text-sidebar-foreground border-r border-sidebar-border transition-all duration-200',
        collapsed ? 'w-16' : 'w-60'
      )}>
        {/* Logo */}
        <div className="flex items-center gap-2 px-4 h-14 border-b border-sidebar-border">
          <Monitor className="h-6 w-6 text-sidebar-primary flex-shrink-0" />
          {!collapsed && <span className="font-bold text-lg tracking-tight text-sidebar-primary-foreground">Intelliserve</span>}
        </div>

        {/* Nav */}
        <nav className="flex-1 py-3 px-2 space-y-1">
          {visibleNav.map(item => {
            const active = location.pathname === item.path || (item.path === '/inbox' && location.pathname.startsWith('/tickets/'));
            return (
              <button key={item.path} onClick={() => navigate(item.path)}
                className={cn(
                  'w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                  active
                    ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                    : 'text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground'
                )}>
                <item.icon className="h-4 w-4 flex-shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-3 border-t border-sidebar-border space-y-2">
          {!collapsed && user && (
            <div className="flex items-center gap-2 px-2 mb-2">
              <div className="w-7 h-7 rounded-full bg-sidebar-primary/20 flex items-center justify-center">
                <User className="h-3.5 w-3.5 text-sidebar-primary" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium truncate">{user.name}</p>
                <p className="text-[10px] text-sidebar-foreground/50 capitalize">{user.role}</p>
              </div>
            </div>
          )}
          <div className="flex gap-1">
            <Button variant="ghost" size="icon" className="h-8 w-8 text-sidebar-foreground/50 hover:text-sidebar-foreground" onClick={() => setCollapsed(!collapsed)}>
              {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
            </Button>
            {!collapsed && (
              <Button variant="ghost" size="sm" className="flex-1 text-xs text-sidebar-foreground/50 hover:text-sidebar-foreground gap-1" onClick={() => { logout(); navigate('/'); }}>
                <LogOut className="h-3 w-3" /> Sign Out
              </Button>
            )}
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-auto">
        <div className="p-6 max-w-7xl mx-auto">{children}</div>
      </main>
    </div>
  );
};

export default AppLayout;
