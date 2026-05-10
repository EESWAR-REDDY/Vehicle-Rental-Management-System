import { useEffect, useMemo, useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { Layout } from '../components/layout/Layout.jsx';
import { PageTransition } from '../components/layout/PageTransition.jsx';
import { SEOHead } from '../components/ui/SEOHead.jsx';
import { Input } from '../components/ui/Input.jsx';
import { Select } from '../components/ui/Select.jsx';
import { VehicleCard } from '../components/vehicle/VehicleCard.jsx';
import { VehicleCardSkeleton } from '../components/ui/Skeleton.jsx';
import { useRental } from '../context/RentalContext.jsx';

const CATEGORIES = ['All', 'Sedan', 'SUV', 'Hatchback', 'Luxury', 'Electric', 'MPV'];
const FUELS = ['All', 'Petrol', 'Diesel', 'Electric', 'Hybrid'];

/** Filters + search over the JSON-backed fleet with deterministic sort. */
export function Vehicles() {
  const { vehicles } = useRental();
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 420);
    return () => clearTimeout(t);
  }, []);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [fuel, setFuel] = useState('All');
  const [seats, setSeats] = useState('Any');
  const [priceMax, setPriceMax] = useState(80000);
  const [sort, setSort] = useState('price-asc');

  const filtered = useMemo(() => {
    let list = [...vehicles];

    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (v) =>
          v.name.toLowerCase().includes(q) ||
          v.category.toLowerCase().includes(q) ||
          v.fuelType.toLowerCase().includes(q),
      );
    }
    if (category !== 'All') list = list.filter((v) => v.category === category);
    if (fuel !== 'All') list = list.filter((v) => v.fuelType === fuel);
    if (seats !== 'Any') list = list.filter((v) => String(v.seatingCapacity) === seats);
    list = list.filter((v) => v.pricePerDay <= Number(priceMax));

    if (sort === 'price-asc') list.sort((a, b) => a.pricePerDay - b.pricePerDay);
    if (sort === 'price-desc') list.sort((a, b) => b.pricePerDay - a.pricePerDay);
    if (sort === 'rating-desc') list.sort((a, b) => b.rating - a.rating);

    return list;
  }, [vehicles, query, category, fuel, seats, priceMax, sort]);

  return (
    <Layout>
      <SEOHead
        title="Fleet catalogue"
        description="Browse DriveEasy vehicles — filter by category, fuel, seating, and price."
      />
      <PageTransition>
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-display text-3xl font-bold text-navy-900 dark:text-white">Fleet catalogue</h1>
              <p className="mt-2 text-slate-600 dark:text-slate-400">
                {filtered.length} vehicles match your criteria.
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-4 shadow-corporate dark:border-slate-800 dark:bg-navy-900 sm:p-6">
            <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-navy-900 dark:text-white">
              <SlidersHorizontal className="h-4 w-4" /> Refine results
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6">
              <div className="relative xl:col-span-2">
                <Search className="pointer-events-none absolute left-3 top-[38px] h-4 w-4 text-slate-400" />
                <Input
                  label="Search"
                  placeholder="Model, category, fuel..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Select label="Category" value={category} onChange={(e) => setCategory(e.target.value)}>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </Select>
              <Select label="Fuel type" value={fuel} onChange={(e) => setFuel(e.target.value)}>
                {FUELS.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </Select>
              <Select label="Seating" value={seats} onChange={(e) => setSeats(e.target.value)}>
                <option value="Any">Any</option>
                <option value="4">4</option>
                <option value="5">5</option>
                <option value="7">7</option>
              </Select>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Max price / day (₹)
                </label>
                <input
                  type="range"
                  min={2000}
                  max={80000}
                  step={500}
                  value={priceMax}
                  onChange={(e) => setPriceMax(Number(e.target.value))}
                  className="w-full accent-navy-900"
                />
                <p className="mt-1 text-xs text-slate-500">
                  Up to ₹{priceMax.toLocaleString('en-IN')}
                </p>
              </div>
              <Select label="Sort by" value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
                <option value="rating-desc">Rating</option>
              </Select>
            </div>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {loading
              ? Array.from({ length: 6 }).map((_, i) => <VehicleCardSkeleton key={i} />)
              : filtered.map((v) => <VehicleCard key={v.id} vehicle={v} />)}
          </div>

          {!loading && filtered.length === 0 && (
            <p className="mt-12 text-center text-slate-600 dark:text-slate-400">
              No vehicles match — try widening filters or clearing search.
            </p>
          )}
        </div>
      </PageTransition>
    </Layout>
  );
}
