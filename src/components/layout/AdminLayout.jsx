import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  BarChart3,
  Car,
  LayoutDashboard,
  LogOut,
  Settings,
  Users,
  ClipboardList,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import { Button } from '../ui/Button.jsx';

const sideClass = ({ isActive }) =>
  `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
    isActive
      ? 'bg-white text-navy-900 shadow-sm dark:bg-navy-800 dark:text-white'
      : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-navy-800/80'
  }`;

/** Admin shell with persistent sidebar for fleet operations. */
export function AdminLayout() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen bg-slate-100 dark:bg-navy-950">
      <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-navy-900 lg:block">
        <div className="flex h-full flex-col px-4 py-6">
          <div className="flex items-center gap-2 px-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900 text-white">
              <Car className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display text-sm font-semibold text-navy-900 dark:text-white">DriveEasy</p>
              <p className="text-xs text-slate-500">Operations</p>
            </div>
          </div>
          <nav className="mt-8 flex flex-1 flex-col gap-1">
            <NavLink to="/admin" end className={sideClass}>
              <LayoutDashboard className="h-4 w-4" /> Overview
            </NavLink>
            <NavLink to="/admin/vehicles" className={sideClass}>
              <Car className="h-4 w-4" /> Fleet
            </NavLink>
            <NavLink to="/admin/bookings" className={sideClass}>
              <ClipboardList className="h-4 w-4" /> Bookings
            </NavLink>
            <NavLink to="/admin/customers" className={sideClass}>
              <Users className="h-4 w-4" /> Customers
            </NavLink>
            <NavLink to="/admin/analytics" className={sideClass}>
              <BarChart3 className="h-4 w-4" /> Analytics
            </NavLink>
          </nav>
          <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
            <p className="truncate px-2 text-xs text-slate-500">{user?.email}</p>
            <Button
              variant="ghost"
              size="sm"
              className="mt-2 w-full justify-start"
              onClick={() => {
                logout();
                navigate('/');
              }}
            >
              <LogOut className="mr-2 h-4 w-4" /> Sign out
            </Button>
          </div>
        </div>
      </aside>

      <div className="flex min-h-screen flex-1 flex-col">
        <header className="border-b border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-navy-900 lg:hidden">
          <div className="flex items-center justify-between">
            <span className="font-display font-semibold text-navy-900 dark:text-white">Admin</span>
            <Settings className="h-5 w-5 text-slate-500" aria-hidden />
          </div>
          <nav className="mt-3 flex gap-2 overflow-x-auto pb-1 text-sm">
            <NavLink to="/admin" end className={sideClass}>
              Overview
            </NavLink>
            <NavLink to="/admin/vehicles" className={sideClass}>
              Fleet
            </NavLink>
            <NavLink to="/admin/bookings" className={sideClass}>
              Bookings
            </NavLink>
            <NavLink to="/admin/customers" className={sideClass}>
              Customers
            </NavLink>
            <NavLink to="/admin/analytics" className={sideClass}>
              Analytics
            </NavLink>
          </nav>
        </header>
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
