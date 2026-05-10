import { Layout } from '../components/layout/Layout.jsx';
import { PageTransition } from '../components/layout/PageTransition.jsx';
import { SEOHead } from '../components/ui/SEOHead.jsx';

export function About() {
  return (
    <Layout>
      <SEOHead title="About DriveEasy" description="Mission, governance, and how we operate enterprise mobility." />
      <PageTransition>
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-bold text-navy-900 dark:text-white">About DriveEasy</h1>
          <p className="mt-6 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            DriveEasy partners with enterprises that need predictable ground transportation — not consumer surge pricing,
            but contract-grade SLAs, inspection discipline, and finance-friendly reporting.
          </p>
          <h2 className="mt-10 font-display text-xl font-semibold text-navy-900 dark:text-white">Governance</h2>
          <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-400">
            Fleet procurement follows documented inspection routes; vehicles carry harmonized insurance declarations for
            cross-city programmes. Customer data is minimised to operational necessity and retained per policy schedules.
          </p>
          <h2 className="mt-10 font-display text-xl font-semibold text-navy-900 dark:text-white">Coverage</h2>
          <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-400">
            Primary corridors include Hyderabad, Bengaluru, and Mumbai with hub-and-spoke substitution logic — if a
            reserved class is unavailable, we substitute upward at no additional day-rate delta.
          </p>
        </div>
      </PageTransition>
    </Layout>
  );
}
