import { useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { PageTransition } from '../../components/layout/PageTransition.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { Input } from '../../components/ui/Input.jsx';
import { Select } from '../../components/ui/Select.jsx';
import { SEOHead } from '../../components/ui/SEOHead.jsx';
import { formatInr } from '../../utils/currency.js';
import { useRental } from '../../context/RentalContext.jsx';

const initialForm = {
  name: '',
  category: 'Sedan',
  fuelType: 'Petrol',
  seatingCapacity: 5,
  pricePerDay: 5000,
  rating: 4.5,
  transmission: 'Automatic',
  year: 2024,
  mileage: '30 mpg',
  image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1200&q=80',
  description: '',
  features: 'GPS, Bluetooth, Cruise control',
};

/** Fleet registry with add / edit / delete — persisted via RentalContext. */
export function AdminVehicles() {
  const { vehicles, addVehicle, updateVehicle, deleteVehicle } = useRental();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  function openNew() {
    setEditing(null);
    setForm(initialForm);
    setErrors({});
    setOpen(true);
  }

  function openEdit(v) {
    setEditing(v.id);
    setForm({
      name: v.name,
      category: v.category,
      fuelType: v.fuelType,
      seatingCapacity: v.seatingCapacity,
      pricePerDay: v.pricePerDay,
      rating: v.rating,
      transmission: v.transmission,
      year: v.year,
      mileage: v.mileage,
      image: v.image,
      description: v.description,
      features: (v.features || []).join(', '),
    });
    setErrors({});
    setOpen(true);
  }

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = 'Required';
    if (!form.image.trim()) e.image = 'Image URL required';
    if (Number(form.pricePerDay) <= 0) e.pricePerDay = 'Invalid';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function save() {
    if (!validate()) return;
    const payload = {
      name: form.name.trim(),
      category: form.category,
      fuelType: form.fuelType,
      seatingCapacity: Number(form.seatingCapacity),
      pricePerDay: Number(form.pricePerDay),
      rating: Number(form.rating),
      transmission: form.transmission,
      year: Number(form.year),
      mileage: form.mileage,
      image: form.image.trim(),
      description: form.description.trim(),
      features: form.features.split(',').map((s) => s.trim()).filter(Boolean),
      gallery: [form.image.trim()],
    };
    if (editing) updateVehicle(editing, payload);
    else addVehicle(payload);
    setOpen(false);
  }

  return (
    <PageTransition>
      <SEOHead title="Admin — Fleet" description="Manage DriveEasy vehicles." />
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-navy-900 dark:text-white">Fleet registry</h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{vehicles.length} vehicles live.</p>
        </div>
        <Button onClick={openNew}>
          <Plus className="mr-2 h-4 w-4" /> Add vehicle
        </Button>
      </div>

      <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-corporate dark:border-slate-800 dark:bg-navy-900">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500 dark:border-slate-800 dark:bg-navy-950">
            <tr>
              <th className="px-4 py-3">Vehicle</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">₹/day</th>
              <th className="px-4 py-3">Rating</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {vehicles.map((v) => (
              <tr key={v.id} className="border-b border-slate-100 dark:border-slate-800">
                <td className="px-4 py-3 font-medium text-navy-900 dark:text-white">{v.name}</td>
                <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{v.category}</td>
                <td className="px-4 py-3">{formatInr(v.pricePerDay)}</td>
                <td className="px-4 py-3">{v.rating}</td>
                <td className="px-4 py-3 text-right">
                  <button
                    type="button"
                    className="mr-2 inline-flex rounded-lg p-2 text-navy-800 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-navy-800"
                    onClick={() => openEdit(v)}
                    aria-label="Edit"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    className="inline-flex rounded-lg p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40"
                    onClick={() => deleteVehicle(v.id)}
                    aria-label="Delete"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-4 sm:items-center">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl dark:bg-navy-900">
            <h2 className="font-display text-lg font-semibold text-navy-900 dark:text-white">
              {editing ? 'Edit vehicle' : 'New vehicle'}
            </h2>
            <div className="mt-4 grid gap-3">
              <Input label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} error={errors.name} />
              <div className="grid gap-3 sm:grid-cols-2">
                <Select label="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                  {['Sedan', 'SUV', 'Hatchback', 'Luxury', 'Electric', 'MPV'].map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </Select>
                <Select label="Fuel" value={form.fuelType} onChange={(e) => setForm({ ...form, fuelType: e.target.value })}>
                  {['Petrol', 'Diesel', 'Electric', 'Hybrid'].map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </Select>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <Input
                  label="Seats"
                  type="number"
                  min={2}
                  value={form.seatingCapacity}
                  onChange={(e) => setForm({ ...form, seatingCapacity: e.target.value })}
                />
                <Input
                  label="Price / day (₹)"
                  type="number"
                  value={form.pricePerDay}
                  onChange={(e) => setForm({ ...form, pricePerDay: e.target.value })}
                  error={errors.pricePerDay}
                />
              </div>
              <Input label="Primary image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} error={errors.image} />
              <Input label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              <Input label="Features (comma-separated)" value={form.features} onChange={(e) => setForm({ ...form, features: e.target.value })} />
              <div className="grid gap-3 sm:grid-cols-2">
                <Input label="Transmission" value={form.transmission} onChange={(e) => setForm({ ...form, transmission: e.target.value })} />
                <Input label="Year" type="number" value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} />
              </div>
              <Input label="Mileage / range" value={form.mileage} onChange={(e) => setForm({ ...form, mileage: e.target.value })} />
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <Button variant="secondary" type="button" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="button" onClick={save}>
                Save
              </Button>
            </div>
          </div>
        </div>
      )}
    </PageTransition>
  );
}
