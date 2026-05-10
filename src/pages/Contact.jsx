import { useState } from 'react';
import toast from 'react-hot-toast';
import { Layout } from '../components/layout/Layout.jsx';
import { PageTransition } from '../components/layout/PageTransition.jsx';
import { SEOHead } from '../components/ui/SEOHead.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Input } from '../components/ui/Input.jsx';

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (!name.trim()) e.name = 'Required';
    if (!email.trim()) e.email = 'Required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'Invalid email';
    if (!message.trim()) e.message = 'Required';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(ev) {
    ev.preventDefault();
    if (!validate()) return;
    toast.success('Message recorded — our accounts team will respond within one business day.');
    setName('');
    setEmail('');
    setMessage('');
  }

  return (
    <Layout>
      <SEOHead title="Contact" description="Reach DriveEasy accounts and fleet operations." />
      <PageTransition>
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-bold text-navy-900 dark:text-white">Contact accounts</h1>
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            Enterprise enquiries, MSAs, and fleet pilots — routed to our Hyderabad command centre.
          </p>
          <form onSubmit={handleSubmit} className="mt-10 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-corporate dark:border-slate-800 dark:bg-navy-900">
            <Input label="Name" value={name} onChange={(e) => setName(e.target.value)} error={errors.name} />
            <Input
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
            />
            <div>
              <label htmlFor="msg" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Message
              </label>
              <textarea
                id="msg"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm shadow-sm focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-navy-900/15 dark:border-slate-700 dark:bg-navy-950 dark:text-slate-100 ${
                  errors.message ? 'border-red-500' : 'border-slate-200'
                }`}
              />
              {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
            </div>
            <Button type="submit">Submit enquiry</Button>
          </form>
        </div>
      </PageTransition>
    </Layout>
  );
}
