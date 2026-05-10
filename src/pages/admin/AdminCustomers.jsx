import { useMemo } from 'react';
import { PageTransition } from '../../components/layout/PageTransition.jsx';
import { SEOHead } from '../../components/ui/SEOHead.jsx';
import { useAuth } from '../../context/AuthContext.jsx';

function readUsers() {
  try {
    return JSON.parse(localStorage.getItem('driveeasy_users') || '[]');
  } catch {
    return [];
  }
}

/** Registered customers from local signups (demo registry). */
export function AdminCustomers() {
  const { accountVersion } = useAuth();
  const rows = useMemo(() => readUsers(), [accountVersion]);

  return (
    <PageTransition>
      <SEOHead title="Admin — Customers" description="DriveEasy registered users." />
      <h1 className="font-display text-2xl font-bold text-navy-900 dark:text-white">Customers</h1>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{rows.length} registered accounts.</p>

      <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-corporate dark:border-slate-800 dark:bg-navy-900">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500 dark:border-slate-800 dark:bg-navy-950">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Joined</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((u) => (
              <tr key={u.id} className="border-b border-slate-100 dark:border-slate-800">
                <td className="px-4 py-3 font-medium text-navy-900 dark:text-white">{u.name}</td>
                <td className="px-4 py-3">{u.email}</td>
                <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                  {u.joinedAt ? new Date(u.joinedAt).toLocaleDateString() : '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageTransition>
  );
}
