import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CalendarCheck, CheckCircle2, Fuel, Gauge, Star, Users } from 'lucide-react';
import { Layout } from '../components/layout/Layout.jsx';
import { PageTransition } from '../components/layout/PageTransition.jsx';
import { SEOHead } from '../components/ui/SEOHead.jsx';
import { Button } from '../components/ui/Button.jsx';
import { AvailabilityCalendar } from '../components/vehicle/AvailabilityCalendar.jsx';
import { formatInr } from '../utils/currency.js';
import { useRental } from '../context/RentalContext.jsx';
import { NotFound } from './NotFound.jsx';

export function VehicleDetails() {
  const { id } = useParams();
  const { vehicles } = useRental();
  const vehicle = vehicles.find((v) => v.id === id);
  const [activeImg, setActiveImg] = useState('');

  useEffect(() => {
    if (vehicle) setActiveImg(vehicle.image);
  }, [vehicle?.id, vehicle?.image]);

  if (!vehicle) {
    return (
      <Layout>
        <NotFound embedded />
      </Layout>
    );
  }

  const gallery = [vehicle.image, ...(vehicle.gallery || [])].filter(Boolean);
  const hero = activeImg || vehicle.image;

  return (
    <Layout>
      <SEOHead title={vehicle.name} description={vehicle.description} />
      <PageTransition>
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-corporate dark:border-slate-800 dark:bg-navy-800">
                <img src={hero} alt="" className="aspect-[16/10] w-full object-cover" />
              </div>
              <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-5">
                {gallery.slice(0, 5).map((src, i) => (
                  <button
                    type="button"
                    key={`${src}-${i}`}
                    onClick={() => setActiveImg(src)}
                    className={`overflow-hidden rounded-lg border-2 transition ${
                      hero === src ? 'border-navy-900 dark:border-white' : 'border-transparent opacity-80 hover:opacity-100'
                    }`}
                  >
                    <img src={src} alt="" className="aspect-video w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-medium uppercase tracking-wide text-navy-700 dark:text-slate-400">
                {vehicle.category}
              </p>
              <h1 className="mt-2 font-display text-3xl font-bold text-navy-900 dark:text-white">{vehicle.name}</h1>
              <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
                <span className="inline-flex items-center gap-1">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" /> {vehicle.rating} ({vehicle.reviewCount}{' '}
                  reviews)
                </span>
                <span className="inline-flex items-center gap-1">
                  <Fuel className="h-4 w-4" /> {vehicle.fuelType}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Users className="h-4 w-4" /> {vehicle.seatingCapacity} seats
                </span>
                <span className="inline-flex items-center gap-1">
                  <Gauge className="h-4 w-4" /> {vehicle.mileage}
                </span>
              </div>
              <p className="mt-6 text-slate-600 dark:text-slate-400">{vehicle.description}</p>

              <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-corporate dark:border-slate-800 dark:bg-navy-900">
                <h2 className="font-display text-lg font-semibold text-navy-900 dark:text-white">Pricing</h2>
                <p className="mt-2 text-3xl font-bold text-navy-900 dark:text-white">
                  {formatInr(vehicle.pricePerDay)}
                  <span className="text-base font-normal text-slate-500"> / day</span>
                </p>
                <p className="mt-2 text-sm text-slate-500">Taxes and protection packages calculated at checkout.</p>
                <Link to={`/booking/${vehicle.id}`} className="mt-6 inline-block">
                  <Button size="lg" className="w-full sm:w-auto">
                    <CalendarCheck className="mr-2 h-5 w-5" />
                    Book now
                  </Button>
                </Link>
              </div>

              <div className="mt-10">
                <h2 className="font-display text-lg font-semibold text-navy-900 dark:text-white">Features</h2>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {vehicle.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-12 max-w-xl">
            <AvailabilityCalendar unavailableDates={vehicle.unavailableDates || []} />
          </div>
        </div>
      </PageTransition>
    </Layout>
  );
}
