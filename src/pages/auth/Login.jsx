import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Card } from '../../components/ui/card';
import { toast } from 'sonner';
import { formatApiError } from '../../lib/api';
import { Car } from 'lucide-react';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(email.trim(), password);
      toast.success(`Welcome back, ${user.name}`);
      const to =
        user.role === 'admin'
          ? '/admin'
          : user.role === 'driver'
          ? '/driver'
          : '/passenger';
      navigate(location.state?.from?.pathname || to, { replace: true });
    } catch (err) {
      toast.error(formatApiError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] grid lg:grid-cols-2">
      <div className="hidden lg:flex relative bg-primary text-primary-foreground overflow-hidden">
        <img
          src="https://images.pexels.com/photos/30193117/pexels-photo-30193117.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="Quiet morning street"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="relative z-10 p-12 flex flex-col justify-between w-full">
          <div className="inline-flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-white text-primary grid place-items-center">
              <Car className="w-5 h-5" />
            </div>
            <span className="font-display text-xl font-black tracking-tighter">QuickPoolRide</span>
          </div>
          <div>
            <div className="text-xs uppercase tracking-[0.2em] opacity-80">Welcome back</div>
            <h1 className="mt-2 font-display text-5xl font-black tracking-tighter leading-none">
              Find your next<br />shared ride.
            </h1>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center p-6 sm:p-12">
        <Card className="w-full max-w-md p-8 bg-white border border-border rounded-xl">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Log in</div>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight">Welcome back</h2>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Don't have an account?{' '}
            <Link to="/register" className="text-primary font-semibold hover:underline" data-testid="link-register">
              Sign up
            </Link>
          </p>

          <form onSubmit={submit} className="mt-8 space-y-5">
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5"
                autoComplete="email"
                data-testid="login-email-input"
              />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1.5"
                autoComplete="current-password"
                data-testid="login-password-input"
              />
            </div>
            <Button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-primary hover:bg-primary/90 h-11"
              data-testid="login-submit-btn"
            >
              {loading ? 'Signing in…' : 'Log in'}
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-border text-xs text-muted-foreground">
            <div className="font-bold uppercase tracking-widest mb-2">Test accounts</div>
            <div>Admin: admin@quickpoolride.com / Admin@123</div>
          </div>
        </Card>
      </div>
    </div>
  );
}
