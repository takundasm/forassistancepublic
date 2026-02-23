import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, Monitor } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) { setError('Email is required'); return; }
    const success = login(email);
    if (success) navigate('/dashboard');
    else setError('Invalid credentials');
  };

  const handleSSO = () => {
    // Demo: log in as requester
    login('sarah.johnson@snggt.co.za');
    navigate('/dashboard');
  };

  const handleDemoLogin = (role: 'requester' | 'technician' | 'admin') => {
    login('', role);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Brand */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary/10">
            <Monitor className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-primary tracking-tight">Intelliserve</span>
          </div>
          <p className="text-sm text-muted-foreground">IT Service Management — SNG Grant Thornton</p>
        </div>

        <Card className="shadow-lg border-0 shadow-primary/5">
          <CardHeader className="text-center pb-2">
            <CardTitle className="text-lg">Sign In</CardTitle>
            <CardDescription>Access the IT support portal</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* SSO Button */}
            <Button onClick={handleSSO} className="w-full gap-2 bg-primary hover:bg-primary/90 text-primary-foreground" size="lg">
              <Shield className="h-4 w-4" />
              Sign in with Microsoft 365 / Azure AD
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center"><span className="w-full border-t" /></div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">or use email</span>
              </div>
            </div>

            {/* Email/Password Form */}
            <form onSubmit={handleLogin} className="space-y-3">
              <div className="space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="you@snggt.co.za" value={email} onChange={e => { setEmail(e.target.value); setError(''); }} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} />
              </div>
              {error && <p className="text-sm text-destructive">{error}</p>}
              <Button type="submit" variant="outline" className="w-full">Sign In</Button>
            </form>

            {/* Demo Shortcuts */}
            <div className="pt-2 border-t space-y-2">
              <p className="text-xs text-center text-muted-foreground">Demo Quick Access</p>
              <div className="flex gap-2">
                <Button variant="ghost" size="sm" className="flex-1 text-xs" onClick={() => handleDemoLogin('requester')}>P&C User</Button>
                <Button variant="ghost" size="sm" className="flex-1 text-xs" onClick={() => handleDemoLogin('technician')}>Technician</Button>
                <Button variant="ghost" size="sm" className="flex-1 text-xs" onClick={() => handleDemoLogin('admin')}>Admin</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Login;
