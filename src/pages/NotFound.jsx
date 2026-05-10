import { Link } from 'react-router-dom';
import { Layout } from '../components/layout/Layout.jsx';
import { PageTransition } from '../components/layout/PageTransition.jsx';
import { SEOHead } from '../components/ui/SEOHead.jsx';
import { Button } from '../components/ui/Button.jsx';

/** 404 route — supports embedding inside other shells via `embedded`. */
export function NotFound({ embedded }) {
  const inner = (
    <PageTransition>
      <div className={`mx-auto max-w-lg text-center ${embedded ? 'py-16' : 'px-4 py-24'}`}>
        <SEOHead title="Page not found" description="The requested DriveEasy page does not exist." />
        <p className="text-sm font-semibold uppercase tracking-widest text-navy-700 dark:text-slate-400">404</p>
        <h1 className="mt-4 font-display text-3xl font-bold text-navy-900 dark:text-white">Page not found</h1>
        <p className="mt-4 text-slate-600 dark:text-slate-400">
          The link may be outdated or the fleet reference may have moved.
        </p>
        <Link to="/" className="mt-8 inline-block">
          <Button>Return home</Button>
        </Link>
      </div>
    </PageTransition>
  );

  if (embedded) return inner;
  return <Layout>{inner}</Layout>;
}
