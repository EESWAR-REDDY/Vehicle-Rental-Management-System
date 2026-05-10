import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Layout } from '../components/layout/Layout.jsx';
import { PageTransition } from '../components/layout/PageTransition.jsx';
import { SEOHead } from '../components/ui/SEOHead.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Input } from '../components/ui/Input.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (!email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'Invalid email';
    if (!password) e.password = 'Password is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(ev) {
    ev.preventDefault();
    if (!validate()) return;
    const res = login(email, password);
    if (res.ok) {
      toast.success('Signed in.');
      navigate(from, { replace: true });
    } else {
      toast.error(res.error || 'Login failed');
    }
  }

  return (
    <Layout>
      <SEOHead title="Sign in" description="Access your DriveEasy dashboard and bookings." />
      <PageTransition>
        <div className="mx-auto max-w-md px-4 py-16 sm:px-6">
          <h1 className="text-center font-display text-3xl font-bold text-navy-900 dark:text-white">Welcome back</h1>
          <p className="mt-2 text-center text-sm text-slate-600 dark:text-slate-400">
            Sign in to manage reservations and fleet preferences.
          </p>
          <form onSubmit={handleSubmit} className="mt-10 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-corporate dark:border-slate-800 dark:bg-navy-900">
            <Input
              label="Work email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
            />
            <Input
              label="Password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
            />
            <Button type="submit" className="w-full">
              Sign in
            </Button>
            <p className="text-center text-sm text-slate-600 dark:text-slate-400">
              No account?{' '}
              <Link to="/signup" className="font-medium text-navy-900 underline dark:text-white">
                Register
              </Link>
            </p>
            <p className="rounded-lg bg-slate-50 p-3 text-xs text-slate-600 dark:bg-navy-950 dark:text-slate-400">
              Demo admin: <code className="font-mono">admin@driveeasy.com</code> /{' '}
              <code className="font-mono">Admin@123</code>
            </p>
          </form>
        </div>
      </PageTransition>
    </Layout>
  );
}
