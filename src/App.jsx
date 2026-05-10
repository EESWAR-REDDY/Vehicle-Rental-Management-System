import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ProtectedRoute } from './components/auth/ProtectedRoute.jsx';
import { AdminLayout } from './components/layout/AdminLayout.jsx';
import { useTheme } from './context/ThemeContext.jsx';
import { About } from './pages/About.jsx';
import { AdminAnalytics } from './pages/admin/AdminAnalytics.jsx';
import { AdminBookings } from './pages/admin/AdminBookings.jsx';
import { AdminCustomers } from './pages/admin/AdminCustomers.jsx';
import { AdminOverview } from './pages/admin/AdminOverview.jsx';
import { AdminVehicles } from './pages/admin/AdminVehicles.jsx';
import { Booking } from './pages/Booking.jsx';
import { Contact } from './pages/Contact.jsx';
import { Dashboard } from './pages/Dashboard.jsx';
import { Home } from './pages/Home.jsx';
import { Login } from './pages/Login.jsx';
import { NotFound } from './pages/NotFound.jsx';
import { Signup } from './pages/Signup.jsx';
import { VehicleDetails } from './pages/VehicleDetails.jsx';
import { Vehicles } from './pages/Vehicles.jsx';

/** Scroll window to top on route changes for predictable SPA UX. */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
}

/** Root router — marketing routes + authenticated dashboards + nested admin. */
export default function App() {
  const { isDark } = useTheme();

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/vehicles" element={<Vehicles />} />
        <Route path="/vehicles/:id" element={<VehicleDetails />} />
        <Route path="/booking/:vehicleId" element={<Booking />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute adminOnly>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminOverview />} />
          <Route path="vehicles" element={<AdminVehicles />} />
          <Route path="bookings" element={<AdminBookings />} />
          <Route path="customers" element={<AdminCustomers />} />
          <Route path="analytics" element={<AdminAnalytics />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Toaster
        position="top-right"
        toastOptions={{
          className: '',
          style: {
            background: isDark ? '#0f172a' : '#fff',
            color: isDark ? '#f1f5f9' : '#0f172a',
            border: isDark ? '1px solid #334155' : '1px solid #e2e8f0',
          },
        }}
      />
    </>
  );
}
