import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Layout } from '../components/layout/Layout.jsx';
import { PageTransition } from '../components/layout/PageTransition.jsx';
import { SEOHead } from '../components/ui/SEOHead.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Input } from '../components/ui/Input.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (!name.trim()) e.name = 'Full name is required';
    if (!email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'Invalid email';
    if (!password) e.password = 'Password is required';
    else if (password.length < 8) e.password = 'Minimum 8 characters';
    if (password !== confirm) e.confirm = 'Passwords must match';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(ev) {
    ev.preventDefault();
    if (!validate()) return;
    const res = signup(name, email, password);
    if (res.ok) {
      toast.success('Account created.');
      navigate('/dashboard');
    } else {
      toast.error(res.error || 'Could not register');
    }
  }

  return (
    <Layout>
      <SEOHead title="Create account" description="Join DriveEasy for bookings, wishlists, and fleet alerts." />
      <PageTransition>
        <div className="mx-auto max-w-md px-4 py-16 sm:px-6">
          <h1 className="text-center font-display text-3xl font-bold text-navy-900 dark:text-white">Create account</h1>
          <p className="mt-2 text-center text-sm text-slate-600 dark:text-slate-400">
            Corporate-grade access to bookings and notifications.
          </p>
          <form onSubmit={handleSubmit} className="mt-10 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-corporate dark:border-slate-800 dark:bg-navy-900">
            <Input label="Full name" value={name} onChange={(e) => setName(e.target.value)} error={errors.name} />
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
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
            />
            <Input
              label="Confirm password"
              type="password"
              autoComplete="new-password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              error={errors.confirm}
            />
            <Button type="submit" className="w-full">
              Register
            </Button>
            <p className="text-center text-sm text-slate-600 dark:text-slate-400">
              Already registered?{' '}
              <Link to="/login" className="font-medium text-navy-900 underline dark:text-white">
                Sign in
              </Link>
            </p>
          </form>
        </div>
      </PageTransition>
    </Layout>
  );
}
