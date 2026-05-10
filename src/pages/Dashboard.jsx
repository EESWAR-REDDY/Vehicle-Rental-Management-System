import { useMemo, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { Bell, Bookmark, Calendar, User } from 'lucide-react';
import { Layout } from '../components/layout/Layout.jsx';
import { PageTransition } from '../components/layout/PageTransition.jsx';
import { SEOHead } from '../components/ui/SEOHead.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Input } from '../components/ui/Input.jsx';
import { formatInrDecimals } from '../utils/currency.js';
import { VehicleCard } from '../components/vehicle/VehicleCard.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useRental } from '../context/RentalContext.jsx';

export function Dashboard() {
  const { user, updateProfile, isAdmin } = useAuth();
  const { bookings, vehicles, wishlist, notifications, markNotificationRead, markAllNotificationsRead } = useRental();
  const [tab, setTab] = useState('profile');
  const [name, setName] = useState(user?.name ?? '');
  const [email, setEmail] = useState(user?.email ?? '');

  const myBookings = useMemo(
    () => bookings.filter((b) => b.userId === user?.id || b.userEmail === user?.email),
    [bookings, user],
  );

  const wishlistVehicles = useMemo(
    () => vehicles.filter((v) => wishlist.has(v.id)),
    [vehicles, wishlist],
  );

  function saveProfile(ev) {
    ev.preventDefault();
    updateProfile({ name, email });
  }

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'bookings', label: 'Bookings', icon: Calendar },
    { id: 'wishlist', label: 'Wishlist', icon: Bookmark },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ];

  if (isAdmin) return <Navigate to="/admin" replace />;

  return (
    <Layout>
      <SEOHead title="Account dashboard" description="Profile, bookings, wishlist, and alerts." />
      <PageTransition>
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-bold text-navy-900 dark:text-white">Dashboard</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">Signed in as {user?.email}</p>

          <div className="mt-8 flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition ${
                  tab === id
                    ? 'border-navy-900 text-navy-900 dark:border-white dark:text-white'
                    : 'border-transparent text-slate-500 hover:text-navy-900 dark:hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4" /> {label}
              </button>
            ))}
          </div>

          <div className="mt-8">
            {tab === 'profile' && (
              <form
                onSubmit={saveProfile}
                className="max-w-lg space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-corporate dark:border-slate-800 dark:bg-navy-900"
              >
                <Input label="Display name" value={name} onChange={(e) => setName(e.target.value)} />
                <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                <Button type="submit">Save changes</Button>
              </form>
            )}

            {tab === 'bookings' && (
              <div className="space-y-4">
                {myBookings.length === 0 && (
                  <p className="text-slate-600 dark:text-slate-400">No bookings yet — explore the fleet.</p>
                )}
                {myBookings.map((b) => (
                  <div
                    key={b.id}
                    className="rounded-2xl border border-slate-200 bg-white p-4 shadow-corporate dark:border-slate-800 dark:bg-navy-900"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <p className="font-semibold text-navy-900 dark:text-white">{b.vehicleName}</p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                          {b.pickupDate} → {b.returnDate} · {b.location}
                        </p>
                        <p className="mt-2 text-sm font-medium text-navy-800 dark:text-slate-200">
                          Total {formatInrDecimals(b.total)}
                        </p>
                      </div>
                      <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                        {b.status}
                      </span>
                    </div>
                  </div>
                ))}
                <Link to="/vehicles">
                  <Button variant="secondary">Browse vehicles</Button>
                </Link>
              </div>
            )}

            {tab === 'wishlist' && (
              <div>
                {wishlistVehicles.length === 0 ? (
                  <p className="text-slate-600 dark:text-slate-400">Save vehicles from the catalogue to see them here.</p>
                ) : (
                  <div className="grid gap-6 sm:grid-cols-2">
                    {wishlistVehicles.map((v) => (
                      <VehicleCard key={v.id} vehicle={v} />
                    ))}
                  </div>
                )}
              </div>
            )}

            {tab === 'notifications' && (
              <div className="space-y-4">
                <div className="flex justify-end">
                  <Button variant="ghost" size="sm" type="button" onClick={markAllNotificationsRead}>
                    Mark all read
                  </Button>
                </div>
                {notifications.length === 0 && (
                  <p className="text-slate-600 dark:text-slate-400">You&apos;re all caught up.</p>
                )}
                {notifications.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => markNotificationRead(n.id)}
                    className={`w-full rounded-2xl border p-4 text-left transition ${
                      n.read
                        ? 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-navy-950'
                        : 'border-navy-200 bg-white shadow-corporate dark:border-slate-700 dark:bg-navy-900'
                    }`}
                  >
                    <p className="font-semibold text-navy-900 dark:text-white">{n.title}</p>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{n.message}</p>
                    <p className="mt-2 text-xs text-slate-500">{new Date(n.createdAt).toLocaleString()}</p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </PageTransition>
    </Layout>
  );
}
