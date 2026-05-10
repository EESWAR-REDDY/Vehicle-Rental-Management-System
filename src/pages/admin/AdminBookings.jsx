import { PageTransition } from '../../components/layout/PageTransition.jsx';
import { Select } from '../../components/ui/Select.jsx';
import { SEOHead } from '../../components/ui/SEOHead.jsx';
import { formatInrDecimals } from '../../utils/currency.js';
import { useRental } from '../../context/RentalContext.jsx';

/** Booking ledger with lightweight status administration. */
export function AdminBookings() {
  const { bookings, updateBookingStatus } = useRental();

  return (
    <PageTransition>
      <SEOHead title="Admin — Bookings" description="Manage DriveEasy reservations." />
      <h1 className="font-display text-2xl font-bold text-navy-900 dark:text-white">Bookings</h1>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{bookings.length} records.</p>

      <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-corporate dark:border-slate-800 dark:bg-navy-900">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500 dark:border-slate-800 dark:bg-navy-950">
            <tr>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Guest</th>
              <th className="px-4 py-3">Vehicle</th>
              <th className="px-4 py-3">Window</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b.id} className="border-b border-slate-100 dark:border-slate-800">
                <td className="px-4 py-3 font-mono text-xs text-slate-500">{b.id}</td>
                <td className="px-4 py-3">{b.userEmail}</td>
                <td className="px-4 py-3">{b.vehicleName}</td>
                <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                  {b.pickupDate} → {b.returnDate}
                </td>
                <td className="px-4 py-3">{formatInrDecimals(b.total)}</td>
                <td className="px-4 py-3">
                  <Select
                    value={b.status}
                    onChange={(e) => updateBookingStatus(b.id, e.target.value)}
                    className="py-1.5"
                  >
                    <option value="confirmed">confirmed</option>
                    <option value="completed">completed</option>
                    <option value="cancelled">cancelled</option>
                  </Select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageTransition>
  );
}
