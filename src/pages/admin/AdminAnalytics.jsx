import { useMemo } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { PageTransition } from '../../components/layout/PageTransition.jsx';
import { SEOHead } from '../../components/ui/SEOHead.jsx';
import { useRental } from '../../context/RentalContext.jsx';

/** Revenue trend chart derived from confirmed booking totals. */
export function AdminAnalytics() {
  const { revenueByMonth, bookings } = useRental();

  const data = useMemo(() => {
    if (revenueByMonth.length) return revenueByMonth;
    return [
      { month: '2026-01', revenue: 996000 },
      { month: '2026-02', revenue: 1203500 },
      { month: '2026-03', revenue: 1096800 },
      { month: '2026-04', revenue: 1399200 },
    ];
  }, [revenueByMonth]);

  const total = bookings.reduce((s, b) => s + (b.status === 'cancelled' ? 0 : b.total || 0), 0);
  const rupeeFmt = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

  return (
    <PageTransition>
      <SEOHead title="Admin — Analytics" description="Revenue analytics for DriveEasy." />
      <h1 className="font-display text-2xl font-bold text-navy-900 dark:text-white">Analytics</h1>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
        Recognized revenue (demo):{' '}
        <span className="font-semibold text-navy-900 dark:text-white">{rupeeFmt.format(total)}</span>
      </p>

      <div className="mt-8 h-80 w-full rounded-2xl border border-slate-200 bg-white p-4 shadow-corporate dark:border-slate-800 dark:bg-navy-900">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#1e3a5f" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#1e3a5f" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:stroke-slate-700" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#64748b" />
            <YAxis tick={{ fontSize: 12 }} stroke="#64748b" />
            <Tooltip
              contentStyle={{
                borderRadius: 12,
                border: '1px solid #e2e8f0',
              }}
              formatter={(value) => [rupeeFmt.format(Number(value)), 'Revenue']}
            />
            <Area type="monotone" dataKey="revenue" stroke="#0f172a" fillOpacity={1} fill="url(#rev)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </PageTransition>
  );
}
