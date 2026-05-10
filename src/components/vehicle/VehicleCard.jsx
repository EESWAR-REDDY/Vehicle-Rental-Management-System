import { Link } from 'react-router-dom';
import { Fuel, Gauge, Heart, Star, Users } from 'lucide-react';
import { formatInr } from '../../utils/currency.js';
import { Button } from '../ui/Button.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { useRental } from '../../context/RentalContext.jsx';

export function VehicleCard({ vehicle, showWishlist = true }) {
  const { isAuthenticated } = useAuth();
  const { wishlist, toggleWishlist } = useRental();
  const onList = wishlist.has(vehicle.id);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-corporate transition hover:border-slate-300 dark:border-slate-800 dark:bg-navy-900 dark:hover:border-slate-700">
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-navy-800">
        <img
          src={vehicle.image}
          alt=""
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          loading="lazy"
        />
        {showWishlist && isAuthenticated && (
          <button
            type="button"
            onClick={() => toggleWishlist(vehicle.id)}
            className="absolute right-3 top-3 rounded-full bg-white/95 p-2 shadow-md transition hover:bg-white dark:bg-navy-900/95 dark:hover:bg-navy-800"
            aria-label={onList ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart
              className={`h-4 w-4 ${onList ? 'fill-red-500 text-red-500' : 'text-slate-700 dark:text-slate-300'}`}
            />
          </button>
        )}
        <span className="absolute bottom-3 left-3 rounded-md bg-navy-900/90 px-2 py-0.5 text-xs font-medium text-white">
          {vehicle.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-display text-lg font-semibold text-navy-900 dark:text-white">{vehicle.name}</h3>
        <div className="mt-2 flex flex-wrap gap-3 text-xs text-slate-600 dark:text-slate-400">
          <span className="inline-flex items-center gap-1">
            <Fuel className="h-3.5 w-3.5" /> {vehicle.fuelType}
          </span>
          <span className="inline-flex items-center gap-1">
            <Users className="h-3.5 w-3.5" /> {vehicle.seatingCapacity} seats
          </span>
          <span className="inline-flex items-center gap-1">
            <Gauge className="h-3.5 w-3.5" /> {vehicle.transmission}
          </span>
        </div>
        <div className="mt-3 flex items-center gap-2">
          <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden />
          <span className="text-sm font-medium text-slate-800 dark:text-slate-200">{vehicle.rating}</span>
          <span className="text-xs text-slate-500">({vehicle.reviewCount} reviews)</span>
        </div>
        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">From</p>
            <p className="text-xl font-semibold text-navy-900 dark:text-white">
              {formatInr(vehicle.pricePerDay)}
              <span className="text-sm font-normal text-slate-500">/day</span>
            </p>
          </div>
          <Link to={`/vehicles/${vehicle.id}`}>
            <Button size="sm">Book now</Button>
          </Link>
        </div>
      </div>
    </article>
  );
}
