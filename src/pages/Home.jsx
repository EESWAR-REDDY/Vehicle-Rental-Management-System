import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck, Shield, Sparkles, Truck } from 'lucide-react';
import { Layout } from '../components/layout/Layout.jsx';
import { PageTransition } from '../components/layout/PageTransition.jsx';
import { SEOHead } from '../components/ui/SEOHead.jsx';
import { Button } from '../components/ui/Button.jsx';
import { VehicleCard } from '../components/vehicle/VehicleCard.jsx';
import { useRental } from '../context/RentalContext.jsx';

const testimonials = [
  {
    quote:
      'DriveEasy standardized our airport transfers. Billing is predictable and vehicles arrive impeccably prepared.',
    name: 'Priya Menon',
    role: 'Travel Operations, Apex Consulting',
  },
  {
    quote:
      'We rotated a blended sedan and SUV fleet across three cities without a single logistics escalation.',
    name: 'Daniel Ortiz',
    role: 'Regional PMO, Northwind Labs',
  },
  {
    quote:
      'The admin dashboard gives our finance team export-ready summaries — rare in rental portals.',
    name: 'Ananya Rao',
    role: 'Procurement Lead, Stellar Finance',
  },
];

export function Home() {
  const { vehicles } = useRental();
  const featured = vehicles.slice(0, 6);

  return (
    <Layout>
      <SEOHead
        title="DriveEasy — Corporate Vehicle Rental"
        description="Premium fleet rental for enterprises. Transparent pricing, verified vehicles, and dedicated account coverage."
      />
      <PageTransition>
        <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white dark:from-navy-950 dark:to-navy-900">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-navy-100/40 via-transparent to-transparent dark:from-navy-700/20" />
          <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:flex lg:items-center lg:gap-16 lg:px-8 lg:py-28">
            <div className="max-w-xl">
              <p className="text-sm font-semibold uppercase tracking-widest text-navy-700 dark:text-slate-400">
                Enterprise mobility
              </p>
              <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-navy-950 dark:text-white sm:text-5xl">
                Vehicle rental, engineered for serious teams.
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
                DriveEasy delivers a disciplined fleet experience — curated vehicles, contract-grade pricing, and operational
                transparency suitable for placement-ready demos and production pilots alike.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link to="/vehicles">
                  <Button size="lg">
                    Browse fleet
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button variant="secondary" size="lg">
                    Talk to accounts
                  </Button>
                </Link>
              </div>
            </div>
            <div className="mt-14 hidden flex-1 lg:mt-0 lg:block">
              <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-corporate dark:border-slate-800 dark:bg-navy-900">
                <img
                  src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1200&q=80"
                  alt=""
                  className="h-80 w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-sm text-white">
                  <p className="font-semibold">Executive chauffeur programs</p>
                  <p className="text-white/80">Hyderabad · Bengaluru · Mumbai corridors</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold text-navy-900 dark:text-white">Featured vehicles</h2>
              <p className="mt-2 text-slate-600 dark:text-slate-400">
                A snapshot of our blended fleet — hybrid sedans to extended luxury.
              </p>
            </div>
            <Link to="/vehicles" className="text-sm font-medium text-navy-800 hover:underline dark:text-slate-300">
              View all vehicles →
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((v) => (
              <VehicleCard key={v.id} vehicle={v} />
            ))}
          </div>
        </section>

        <section className="border-y border-slate-200 bg-slate-50 py-16 dark:border-slate-800 dark:bg-navy-950/50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center font-display text-2xl font-bold text-navy-900 dark:text-white">
              Why enterprises choose DriveEasy
            </h2>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {[
                {
                  icon: Shield,
                  title: 'Compliance-first contracts',
                  body: 'Standard MSAs, insurance attestations, and duty-of-care reporting baked into workflows.',
                },
                {
                  icon: Truck,
                  title: 'Fleet discipline',
                  body: 'Predictable inspection cadence, telematics-ready vehicles, and SLA-backed substitutions.',
                },
                {
                  icon: BadgeCheck,
                  title: 'Transparent economics',
                  body: 'No surge gimmicks — linear daily rates with consolidated invoicing for finance teams.',
                },
              ].map(({ icon: Icon, title, body }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-corporate dark:border-slate-800 dark:bg-navy-900"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-white dark:bg-navy-700">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-semibold text-navy-900 dark:text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-navy-700 dark:text-slate-400" />
            <h2 className="font-display text-2xl font-bold text-navy-900 dark:text-white">What clients say</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <blockquote
                key={t.name}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-corporate dark:border-slate-800 dark:bg-navy-900"
              >
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">&ldquo;{t.quote}&rdquo;</p>
                <footer className="mt-4 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <p className="font-semibold text-navy-900 dark:text-white">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </section>
      </PageTransition>
    </Layout>
  );
}
