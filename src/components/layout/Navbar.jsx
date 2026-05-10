import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Car,
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  Moon,
  Shield,
  Sun,
  User,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import { useTheme } from '../../context/ThemeContext.jsx';
import { Button } from '../ui/Button.jsx';

const navLinkClass = ({ isActive }) =>
  `text-sm font-medium transition ${
    isActive
      ? 'text-navy-900 dark:text-white'
      : 'text-slate-600 hover:text-navy-900 dark:text-slate-400 dark:hover:text-white'
  }`;

export function Navbar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const links = (
    <>
      <NavLink to="/vehicles" className={navLinkClass} onClick={() => setOpen(false)}>
        Vehicles
      </NavLink>
      <NavLink to="/about" className={navLinkClass} onClick={() => setOpen(false)}>
        About
      </NavLink>
      <NavLink to="/contact" className={navLinkClass} onClick={() => setOpen(false)}>
        Contact
      </NavLink>
      {isAuthenticated && !isAdmin && (
        <NavLink to="/dashboard" className={navLinkClass} onClick={() => setOpen(false)}>
          Dashboard
        </NavLink>
      )}
      {isAdmin && (
        <NavLink to="/admin" className={navLinkClass} onClick={() => setOpen(false)}>
          Admin
        </NavLink>
      )}
    </>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-navy-950/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 text-navy-900 dark:text-white" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900 text-white dark:bg-navy-700">
            <Car className="h-5 w-5" aria-hidden />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">DriveEasy</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">{links}</nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-navy-800"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>

          {isAuthenticated ? (
            <div className="hidden items-center gap-2 sm:flex">
              <span className="max-w-[140px] truncate text-sm text-slate-600 dark:text-slate-400">{user?.name}</span>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  logout();
                  navigate('/');
                }}
              >
                <LogOut className="mr-1 h-4 w-4" />
                Log out
              </Button>
            </div>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Link to="/login">
                <Button variant="ghost" size="sm">
                  <LogIn className="mr-1 h-4 w-4" />
                  Login
                </Button>
              </Link>
              <Link to="/signup">
                <Button size="sm">Sign up</Button>
              </Link>
            </div>
          )}

          <button
            type="button"
            className="rounded-lg p-2 md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label="Menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 dark:border-slate-800 dark:bg-navy-950 md:hidden">
          <div className="flex flex-col gap-3">{links}</div>
          <div className="mt-4 flex flex-col gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200">
                  <LayoutDashboard className="h-4 w-4" /> Dashboard
                </Link>
                {isAdmin && (
                  <Link to="/admin" className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200">
                    <Shield className="h-4 w-4" /> Admin
                  </Link>
                )}
                <button
                  type="button"
                  className="flex items-center gap-2 text-left text-sm text-slate-700 dark:text-slate-200"
                  onClick={() => {
                    logout();
                    setOpen(false);
                    navigate('/');
                  }}
                >
                  <LogOut className="h-4 w-4" /> Log out
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="flex items-center gap-2 text-sm">
                  <User className="h-4 w-4" /> Login
                </Link>
                <Link to="/signup" className="text-sm font-medium text-navy-900 dark:text-white">
                  Create account
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
