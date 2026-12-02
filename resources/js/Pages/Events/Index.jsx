import React from 'react';
import { useEffect, useState } from 'react'
import { Head, Link, router } from '@inertiajs/react'
import Header from '../../Components/Header'
import Hero from '../../Components/Hero'
import AdvancedFilters from '@/Components/AdvancedFilters';
import CategoryList from '../../Components/CategoryList'
import SearchBar from '../../Components/SearchBar'
import EventList from '../../Components/EventList'
import EmptyState from '../../Components/EmptyState'
import Footer from '@/Components/Footer';
import Pagination from '../../Components/Pagination'

// events llega paginado desde EventController: { data, links, total, ... }
export default function Index({ events, categories, filters }) {
  // const selectedCategory = filters.category ?? 'Todos'
  // const [search, setSearch] = useState(filters.search ?? '')

  // 'events' es el paginador de Laravel: los registros vienen en events.data
  const eventItems = events.data || [];

  const resetAllFilters = () => {
    router.get('/eventos', {}, { preserveScroll: true });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans transition-colors duration-300 dark:bg-slate-900 dark:text-slate-100">
      <Head title="Eventos - Club Atlético Plaza Huincul" />
      <Header />

      <main className="flex-grow pb-16">
        <Hero />

        <section
          id="eventos"
          className="mx-auto max-w-7xl scroll-mt-20 px-4 pt-10 sm:px-6 lg:px-8 space-y-8"
        >
          {/* Buscador y Filtros Múltiples */}
          <AdvancedFilters categories={categories} initialFilters={filters} />

          {/* Encabezado de resultados */}
          {/* Encabezado de resultados */}
            <div className="flex items-center justify-between border-b border-blue-100 pb-4 dark:border-slate-700">
            <div>
              <h2 className="font-display text-2xl font-black tracking-tight text-blue-950 dark:text-blue-200 sm:text-3xl">
                  Próximos eventos
              </h2>

              <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-400">
                Mostrando {eventItems.length} de {events.total}{' '}
                {events.total === 1 ? 'evento encontrado' : 'eventos encontrados'}
              </p>
            </div>
          </div>

          {/* Listado o Estado Vacío */}
          {eventItems.length > 0 ? (
            <>
              <EventList events={eventItems} />

              {/* Controles de Paginación de Laravel */}
              {events.links && events.links.length > 3 && (
                <nav className="mt-10 flex flex-wrap items-center justify-center gap-1.5">
                  {events.links.map((link, index) => (
                    <Link
                      key={index}
                      href={link.url || '#'}
                      preserveScroll
                      preserveState
                      dangerouslySetInnerHTML={{ __html: link.label }}
                      className={`rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors ${
                        link.active
                          ? 'bg-blue-950 text-white shadow-sm'
                          : link.url
                          ? 'bg-white text-blue-950 ring-1 ring-blue-100 hover:bg-blue-50'
                          : 'cursor-not-allowed bg-slate-100 text-slate-400'
                      }`}
                    />
                  ))}
                </nav>
              )}
            </>
          ) : (
            <EmptyState onReset={resetAllFilters} />
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
