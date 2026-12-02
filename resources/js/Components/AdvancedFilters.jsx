
import React, { useState } from 'react';
import { router } from '@inertiajs/react';
import {
  Search,
  SlidersHorizontal,
  X,
  DollarSign,
  Calendar,
  Tag
} from 'lucide-react';

export default function AdvancedFilters({ categories = [], initialFilters = {} }) {
  const [showAdvanced, setShowAdvanced] = useState(
    Boolean(
      initialFilters.min_price ||
      initialFilters.max_price ||
      initialFilters.date_from ||
      initialFilters.date_to
    )
  );

  const [values, setValues] = useState({
    search: initialFilters.search || '',
    category_id: initialFilters.category_id || '',
    min_price: initialFilters.min_price || '',
    max_price: initialFilters.max_price || '',
    date_from: initialFilters.date_from || '',
    date_to: initialFilters.date_to || '',
  });

  const activeCount = Object.values(values).filter((v) => v !== '').length;

  const applyFilters = (updatedValues) => {
    const query = Object.fromEntries(
      Object.entries(updatedValues).filter(([_, v]) => v !== '' && v !== null)
    );

    router.get('/eventos', query, {
      preserveState: true,
      preserveScroll: true,
      replace: true,
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);

    if (name === 'category_id') {
      applyFilters(nextValues);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    applyFilters(values);
  };

  const handleReset = () => {
    const cleared = {
      search: '',
      category_id: '',
      min_price: '',
      max_price: '',
      date_from: '',
      date_to: '',
    };
    setValues(cleared);
    router.get('/eventos', {}, { preserveState: true, preserveScroll: true });
  };

  const inputClass =
    "w-full rounded-xl border border-blue-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:ring-blue-600 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-blue-400 dark:focus:bg-slate-700";

  const labelClass =
    "mb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-950 dark:text-blue-200";

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-blue-100 dark:bg-slate-800 dark:ring-slate-700 sm:p-6"
    >
      {/* Fila principal: Buscador + Categoría + Botón Desplegable */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">

        {/* Buscador por texto */}
        <div className="relative md:col-span-5">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-blue-600 dark:text-blue-400" />
          <input
            type="text"
            name="search"
            value={values.search}
            onChange={handleChange}
            placeholder="Buscar evento o sede..."
            className={`${inputClass} pl-10 pr-4`}
          />
        </div>

        {/* Selector de Categoría */}
        <div className="relative md:col-span-4">
          <Tag className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-blue-600 dark:text-blue-400" />
          <select
            name="category_id"
            value={values.category_id}
            onChange={handleChange}
            className={`${inputClass} appearance-none pl-10 pr-8`}
          >
            <option value="">Todas las categorías</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* Botones de acción */}
        <div className="flex items-center gap-2 md:col-span-3">
          <button
            type="button"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className={`flex flex-1 items-center justify-center gap-2 rounded-xl border px-3.5 py-2.5 text-sm font-semibold transition-colors dark:text-slate-100 ${
              showAdvanced
                ? 'border-blue-950 bg-blue-50 text-blue-950 dark:border-blue-400 dark:bg-slate-700 dark:text-blue-200'
                : 'border-blue-200 bg-white text-slate-700 hover:bg-blue-50/60 dark:border-slate-600 dark:bg-slate-700 dark:hover:bg-slate-600'
            }`}
          >
            <SlidersHorizontal className="h-4 w-4 text-blue-700 dark:text-blue-300" />
            <span>Filtros</span>
            {activeCount > 0 && (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-500 text-xs font-bold text-white">
                {activeCount}
              </span>
            )}
          </button>

          <button
            type="submit"
            className="rounded-xl bg-blue-950 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-blue-800 dark:bg-blue-700 dark:hover:bg-blue-600"
          >
            Buscar
          </button>
        </div>
      </div>

      {/* Panel desplegable */}
      {showAdvanced && (
        <div className="border-t border-blue-100 pt-4 dark:border-slate-700">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {/* Precio mínimo */}
            <div>
              <label className={labelClass}>
                <DollarSign className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                Precio mínimo
              </label>
              <input
                type="number"
                name="min_price"
                min="0"
                step="100"
                value={values.min_price}
                onChange={handleChange}
                placeholder="Ej: 0"
                className={inputClass}
              />
            </div>

            {/* Precio máximo */}
            <div>
              <label className={labelClass}>
                <DollarSign className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                Precio máximo
              </label>
              <input
                type="number"
                name="max_price"
                min="0"
                step="100"
                value={values.max_price}
                onChange={handleChange}
                placeholder="Ej: 10000"
                className={inputClass}
              />
            </div>

            {/* Fecha desde */}
            <div>
              <label className={labelClass}>
                <Calendar className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                Fecha desde
              </label>
              <input
                type="date"
                name="date_from"
                value={values.date_from}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            {/* Fecha hasta */}
            <div>
              <label className={labelClass}>
                <Calendar className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                Fecha hasta
              </label>
              <input
                type="date"
                name="date_to"
                value={values.date_to}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
          </div>

          {activeCount > 0 && (
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 hover:text-amber-700 dark:text-amber-400 dark:hover:text-amber-300"
              >
                <X className="h-3.5 w-3.5" />
                Limpiar todos los filtros ({activeCount})
              </button>
            </div>
          )}
        </div>
      )}
    </form>
  );
}
