import { Car, ClipboardList, DollarSign, Users } from 'lucide-react';
import { useMemo } from 'react';
import { PageTransition } from '../../components/layout/PageTransition.jsx';
import { SEOHead } from '../../components/ui/SEOHead.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { useRental } from '../../context/RentalContext.jsx';

function readUsers() {
  try {
    return JSON.parse(localStorage.getItem('driveeasy_users') || '[]');
  } catch {
    return [];
  }
}

/** High-level KPI cards for operations landing. */
export function AdminOverview() {
  const { accountVersion } = useAuth();
  const { vehicles, bookings } = useRental();
  const customers = useMemo(() => readUsers(), [accountVersion]);

  const revenue = bookings.reduce((sum, b) => sum + (b.status === 'cancelled' ? 0 : b.total || 0), 0);

  const cards = [
    { label: 'Active fleet', value: vehicles.length, icon: Car },
    { label: 'Bookings', value: bookings.length, icon: ClipboardList },
    { label: 'Registered users', value: customers.length, icon: Users },
    { label: 'Revenue (demo)', value: `₹${revenue.toLocaleString('en-IN')}`, icon: DollarSign },
  ];

  return (
    <PageTransition>
      <SEOHead title="Admin — Overview" description="DriveEasy operations dashboard." />
      <div>
        <h1 className="font-display text-2xl font-bold text-navy-900 dark:text-white">Overview</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Snapshot of fleet and booking velocity.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {cards.map(({ label, value, icon: Icon }) => (
            <div
              key={label}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-corporate dark:border-slate-800 dark:bg-navy-900"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-600 dark:text-slate-400">{label}</p>
                <Icon className="h-5 w-5 text-navy-700 dark:text-slate-500" />
              </div>
              <p className="mt-3 text-2xl font-semibold text-navy-900 dark:text-white">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
