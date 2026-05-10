import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import seedVehicles from '../data/vehicles.json';

const STORAGE_VEHICLES = 'driveeasy_vehicles';
const STORAGE_BOOKINGS = 'driveeasy_bookings';
const STORAGE_WISHLIST = 'driveeasy_wishlist';
const STORAGE_NOTIFICATIONS = 'driveeasy_notifications';

const RentalContext = createContext(null);

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

/** Vehicles, bookings, wishlist, and notifications — JSON seed + localStorage persistence. */
export function RentalProvider({ children }) {
  const [vehicles, setVehicles] = useState(() => {
    const stored = readJson(STORAGE_VEHICLES, null);
    return stored && Array.isArray(stored) ? stored : seedVehicles;
  });

  const [bookings, setBookings] = useState(() => readJson(STORAGE_BOOKINGS, []));

  const [wishlist, setWishlist] = useState(() => new Set(readJson(STORAGE_WISHLIST, [])));

  const [notifications, setNotifications] = useState(() => readJson(STORAGE_NOTIFICATIONS, []));

  const syncVehicles = useCallback((next) => {
    setVehicles(next);
    localStorage.setItem(STORAGE_VEHICLES, JSON.stringify(next));
  }, []);

  const syncBookings = useCallback((next) => {
    setBookings(next);
    localStorage.setItem(STORAGE_BOOKINGS, JSON.stringify(next));
  }, []);

  const syncWishlist = useCallback((nextSet) => {
    setWishlist(nextSet);
    localStorage.setItem(STORAGE_WISHLIST, JSON.stringify([...nextSet]));
  }, []);

  const pushNotification = useCallback((title, message) => {
    const entry = {
      id: `n-${Date.now()}`,
      title,
      message,
      read: false,
      createdAt: new Date().toISOString(),
    };
    setNotifications((prev) => {
      const next = [entry, ...prev].slice(0, 50);
      localStorage.setItem(STORAGE_NOTIFICATIONS, JSON.stringify(next));
      return next;
    });
    return entry;
  }, []);

  const addVehicle = useCallback(
    (payload) => {
      const id = `de-v${String(Date.now()).slice(-6)}`;
      const vehicle = {
        ...payload,
        id,
        rating: Number(payload.rating) || 4.5,
        reviewCount: 0,
        gallery: payload.gallery?.length ? payload.gallery : [payload.image],
        unavailableDates: payload.unavailableDates ?? [],
      };
      syncVehicles([vehicle, ...vehicles]);
      toast.success('Vehicle added to fleet.');
      return id;
    },
    [vehicles, syncVehicles],
  );

  const updateVehicle = useCallback(
    (id, patch) => {
      syncVehicles(vehicles.map((v) => (v.id === id ? { ...v, ...patch } : v)));
      toast.success('Vehicle updated.');
    },
    [vehicles, syncVehicles],
  );

  const deleteVehicle = useCallback(
    (id) => {
      syncVehicles(vehicles.filter((v) => v.id !== id));
      const ws = new Set(wishlist);
      ws.delete(id);
      syncWishlist(ws);
      toast.success('Vehicle removed.');
    },
    [vehicles, wishlist, syncVehicles, syncWishlist],
  );

  const toggleWishlist = useCallback(
    (vehicleId) => {
      const ws = new Set(wishlist);
      if (ws.has(vehicleId)) {
        ws.delete(vehicleId);
        toast.success('Removed from wishlist.');
      } else {
        ws.add(vehicleId);
        toast.success('Saved to wishlist.');
      }
      syncWishlist(ws);
    },
    [wishlist, syncWishlist],
  );

  const addBooking = useCallback(
    (booking) => {
      const id = `bk-${Date.now()}`;
      const row = {
        id,
        ...booking,
        status: 'confirmed',
        createdAt: new Date().toISOString(),
      };
      const next = [row, ...bookings];
      syncBookings(next);
      pushNotification(
        'Booking confirmed',
        `${booking.vehicleName} reserved from ${booking.pickupDate}.`,
      );
      toast.success('Booking confirmed.');
      return id;
    },
    [bookings, syncBookings, pushNotification],
  );

  const updateBookingStatus = useCallback(
    (id, status) => {
      syncBookings(bookings.map((b) => (b.id === id ? { ...b, status } : b)));
      toast.success('Booking updated.');
    },
    [bookings, syncBookings],
  );

  const markNotificationRead = useCallback((id) => {
    setNotifications((prev) => {
      const next = prev.map((n) => (n.id === id ? { ...n, read: true } : n));
      localStorage.setItem(STORAGE_NOTIFICATIONS, JSON.stringify(next));
      return next;
    });
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => {
      const next = prev.map((n) => ({ ...n, read: true }));
      localStorage.setItem(STORAGE_NOTIFICATIONS, JSON.stringify(next));
      return next;
    });
  }, []);

  const revenueByMonth = useMemo(() => {
    const map = {};
    bookings.forEach((b) => {
      if (b.status === 'cancelled') return;
      const d = new Date(b.createdAt);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      map[key] = (map[key] || 0) + (b.total ?? 0);
    });
    return Object.entries(map)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, revenue]) => ({ month, revenue }));
  }, [bookings]);

  const value = useMemo(
    () => ({
      vehicles,
      bookings,
      wishlist,
      notifications,
      addVehicle,
      updateVehicle,
      deleteVehicle,
      toggleWishlist,
      addBooking,
      updateBookingStatus,
      markNotificationRead,
      markAllNotificationsRead,
      revenueByMonth,
    }),
    [
      vehicles,
      bookings,
      wishlist,
      notifications,
      addVehicle,
      updateVehicle,
      deleteVehicle,
      toggleWishlist,
      addBooking,
      updateBookingStatus,
      markNotificationRead,
      markAllNotificationsRead,
      revenueByMonth,
    ],
  );

  return <RentalContext.Provider value={value}>{children}</RentalContext.Provider>;
}

export function useRental() {
  const ctx = useContext(RentalContext);
  if (!ctx) throw new Error('useRental must be used within RentalProvider');
  return ctx;
}
