import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import AppLayout from "@/components/AppLayout";
import Login from "@/pages/Login";
import NewTicket from "@/pages/NewTicket";
import Confirmation from "@/pages/Confirmation";
import CentralInbox from "@/pages/CentralInbox";
import TechDashboard from "@/pages/TechDashboard";
import TicketDetail from "@/pages/TicketDetail";
import MyRequests from "@/pages/MyRequests";
import Archive from "@/pages/Archive";
import NotFound from "@/pages/NotFound";

const queryClient = new QueryClient();

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/" replace />;
  return <AppLayout>{children}</AppLayout>;
};

const DashboardRedirect = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/" />;
  if (user.role === 'technician') return <Navigate to="/dashboard" replace />;
  if (user.role === 'admin') return <Navigate to="/inbox" replace />;
  return <Navigate to="/my-requests" replace />;
};

const AppRoutes = () => {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route path="/" element={isAuthenticated ? <DashboardRedirect /> : <Login />} />
      <Route path="/dashboard" element={<ProtectedRoute><TechDashboard /></ProtectedRoute>} />
      <Route path="/inbox" element={<ProtectedRoute><CentralInbox /></ProtectedRoute>} />
      <Route path="/new-ticket" element={<ProtectedRoute><NewTicket /></ProtectedRoute>} />
      <Route path="/confirmation" element={<ProtectedRoute><Confirmation /></ProtectedRoute>} />
      <Route path="/tickets/:id" element={<ProtectedRoute><TicketDetail /></ProtectedRoute>} />
      <Route path="/my-requests" element={<ProtectedRoute><MyRequests /></ProtectedRoute>} />
      <Route path="/archive" element={<ProtectedRoute><Archive /></ProtectedRoute>} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
