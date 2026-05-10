import { Link } from 'react-router-dom';
import { Car, Mail, MapPin, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-navy-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2 text-navy-900 dark:text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900 text-white dark:bg-navy-700">
                <Car className="h-5 w-5" />
              </span>
              <span className="font-display text-lg font-semibold">DriveEasy</span>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Corporate-grade vehicle rental with transparent pricing, predictable fleet quality, and dedicated account
              support for enterprises and professionals.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-navy-900 dark:text-white">Explore</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link className="hover:text-navy-900 dark:hover:text-white" to="/vehicles">
                  Fleet
                </Link>
              </li>
              <li>
                <Link className="hover:text-navy-900 dark:hover:text-white" to="/about">
                  About
                </Link>
              </li>
              <li>
                <Link className="hover:text-navy-900 dark:hover:text-white" to="/contact">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-navy-900 dark:text-white">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-400">
              <li className="flex gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-navy-700 dark:text-slate-500" />
                Tower A, Cyber City, Hyderabad — 500081
              </li>
              <li className="flex gap-2">
                <Phone className="h-4 w-4 shrink-0 text-navy-700 dark:text-slate-500" />
                +91 40 7123 4500
              </li>
              <li className="flex gap-2">
                <Mail className="h-4 w-4 shrink-0 text-navy-700 dark:text-slate-500" />
                fleet@driveeasy.example.com
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-slate-100 pt-8 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-500">
          © {new Date().getFullYear()} DriveEasy Mobility Pvt Ltd. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
