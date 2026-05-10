import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { differenceInCalendarDays, format, parseISO } from 'date-fns';
import { Layout } from '../components/layout/Layout.jsx';
import { PageTransition } from '../components/layout/PageTransition.jsx';
import { SEOHead } from '../components/ui/SEOHead.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Input } from '../components/ui/Input.jsx';
import { Select } from '../components/ui/Select.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { formatInr, formatInrDecimals } from '../utils/currency.js';
import { useRental } from '../context/RentalContext.jsx';

const LOCATIONS = ['Cyber City Hub', 'Airport Terminal T2', 'HITEC City', 'Financial District'];

/** Per-day chauffeur add-on in INR */
const DRIVER_FEE_PER_DAY_INR = 2500;

/** Applies SAVE10 / WELCOME coupon rules to the running total (demo). */
function applyCoupon(code, subtotal) {
  const c = code.trim().toUpperCase();
  if (c === 'SAVE10') return { discount: subtotal * 0.1, label: 'SAVE10 (10%)' };
  if (c === 'WELCOME')
    return { discount: Math.min(2000, subtotal), label: 'WELCOME (₹2,000)' };
  return { discount: 0, label: null };
}

export function Booking() {
  const { vehicleId } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const { vehicles, addBooking } = useRental();
  const vehicle = vehicles.find((v) => v.id === vehicleId);

  const defaultPickup = params.get('pickup') || format(new Date(), 'yyyy-MM-dd');
  const defaultReturn =
    params.get('return') || format(new Date(Date.now() + 86400000 * 2), 'yyyy-MM-dd');

  const [pickupDate, setPickupDate] = useState(defaultPickup);
  const [returnDate, setReturnDate] = useState(defaultReturn);
  const [location, setLocation] = useState(LOCATIONS[0]);
  const [driver, setDriver] = useState(false);
  const [coupon, setCoupon] = useState('');
  const [errors, setErrors] = useState({});

  const days = useMemo(() => {
    try {
      const d = differenceInCalendarDays(parseISO(returnDate), parseISO(pickupDate));
      return d > 0 ? d : 0;
    } catch {
      return 0;
    }
  }, [pickupDate, returnDate]);

  const subtotal = vehicle ? days * vehicle.pricePerDay : 0;
  const driverFee = driver ? days * DRIVER_FEE_PER_DAY_INR : 0;
  const beforeDiscount = subtotal + driverFee;
  const { discount } = applyCoupon(coupon, beforeDiscount);
  const taxes = Math.round((beforeDiscount - discount) * 0.12 * 100) / 100;
  const total = Math.round((beforeDiscount - discount + taxes) * 100) / 100;

  function validate() {
    const e = {};
    if (!pickupDate) e.pickup = 'Required';
    if (!returnDate) e.return = 'Required';
    if (pickupDate && returnDate && parseISO(returnDate) <= parseISO(pickupDate)) {
      e.return = 'Must be after pickup';
    }
    if (!location) e.location = 'Required';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleConfirm() {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: `/booking/${vehicleId}` } });
      return;
    }
    if (!validate() || !vehicle) return;
    addBooking({
      userId: user.id,
      userEmail: user.email,
      vehicleId: vehicle.id,
      vehicleName: vehicle.name,
      pickupDate,
      returnDate,
      location,
      driver,
      coupon: coupon.trim(),
      days,
      subtotal,
      driverFee,
      discount,
      taxes,
      total,
    });
    navigate('/dashboard');
  }

  if (!vehicle) {
    return (
      <Layout>
        <div className="mx-auto max-w-lg px-4 py-20 text-center">
          <p className="text-slate-600 dark:text-slate-400">Vehicle not found.</p>
          <Link to="/vehicles" className="mt-4 inline-block text-navy-800 underline dark:text-slate-300">
            Back to fleet
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <SEOHead title={`Book ${vehicle.name}`} description="Complete your DriveEasy reservation with dates and add-ons." />
      <PageTransition>
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-bold text-navy-900 dark:text-white">Complete booking</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">{vehicle.name}</p>

          <div className="mt-10 grid gap-10 lg:grid-cols-5">
            <div className="space-y-6 lg:col-span-3">
              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  type="date"
                  label="Pickup date"
                  value={pickupDate}
                  onChange={(e) => setPickupDate(e.target.value)}
                  error={errors.pickup}
                />
                <Input
                  type="date"
                  label="Return date"
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  error={errors.return}
                />
              </div>
              <Select label="Pickup location" value={location} onChange={(e) => setLocation(e.target.value)} error={errors.location}>
                {LOCATIONS.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </Select>
              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-navy-900">
                <input
                  type="checkbox"
                  checked={driver}
                  onChange={(e) => setDriver(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 accent-navy-900"
                />
                <div>
                  <p className="font-medium text-navy-900 dark:text-white">Professional driver</p>
                  <p className="text-sm text-slate-500">
                  +₹{DRIVER_FEE_PER_DAY_INR.toLocaleString('en-IN')} / day — vetted chauffeurs, billed with your invoice.
                </p>
                </div>
              </label>
              <Input
                label="Coupon code"
                placeholder="SAVE10 or WELCOME (₹2,000)"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
              />
            </div>

            <aside className="lg:col-span-2">
              <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-corporate dark:border-slate-800 dark:bg-navy-900">
                <h2 className="font-display text-lg font-semibold text-navy-900 dark:text-white">Price summary</h2>
                <dl className="mt-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-slate-600 dark:text-slate-400">
                      Rental ({days} {days === 1 ? 'day' : 'days'} × {formatInr(vehicle.pricePerDay)})
                    </dt>
                    <dd>{formatInrDecimals(subtotal)}</dd>
                  </div>
                  {driver && (
                    <div className="flex justify-between">
                      <dt className="text-slate-600 dark:text-slate-400">Driver</dt>
                      <dd>{formatInrDecimals(driverFee)}</dd>
                    </div>
                  )}
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-700 dark:text-emerald-400">
                      <dt>Discount</dt>
                      <dd>- {formatInrDecimals(discount)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <dt className="text-slate-600 dark:text-slate-400">Taxes & fees (GST 12%)</dt>
                    <dd>{formatInrDecimals(taxes)}</dd>
                  </div>
                  <div className="flex justify-between border-t border-slate-200 pt-3 text-base font-semibold dark:border-slate-700">
                    <dt>Total</dt>
                    <dd>{formatInrDecimals(total)}</dd>
                  </div>
                </dl>
                <Button className="mt-6 w-full" size="lg" onClick={handleConfirm}>
                  {isAuthenticated ? 'Confirm booking' : 'Sign in to confirm'}
                </Button>
                {!isAuthenticated && (
                  <p className="mt-3 text-center text-xs text-slate-500">
                    New user?{' '}
                    <Link className="underline" to="/signup">
                      Create an account
                    </Link>
                  </p>
                )}
              </div>
            </aside>
          </div>
        </div>
      </PageTransition>
    </Layout>
  );
}
