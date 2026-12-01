import { useEffect, useState } from 'react'
import { router } from '@inertiajs/react'
import AppLayout from '../../Layouts/AppLayout'
import Hero from '../../Components/Hero'
import CategoryList from '../../Components/CategoryList'
import SearchBar from '../../Components/SearchBar'
import EventList from '../../Components/EventList'
import EmptyState from '../../Components/EmptyState'
import Pagination from '../../Components/Pagination'

// events llega paginado desde EventController: { data, links, total, ... }
export default function Index({ events, categories, filters }) {
  const selectedCategory = filters.category ?? 'Todos'
  const [search, setSearch] = useState(filters.search ?? '')

  // Pide al servidor la lista filtrada (sin recargar la página)
  const applyFilters = (newFilters) => {
    const params = { ...filters, ...newFilters }
    Object.keys(params).forEach((key) => !params[key] && delete params[key])

    router.get('/eventos', params, {
      preserveState: true,
      preserveScroll: true,
      replace: true,
    })
  }

  // La búsqueda espera a que el usuario deje de escribir
  useEffect(() => {
    if (search === (filters.search ?? '')) return
    const timer = setTimeout(() => applyFilters({ search }), 350)
    return () => clearTimeout(timer)
  }, [search])

  const selectCategory = (name) => applyFilters({ category: name === 'Todos' ? null : name })

  const resetFilters = () => {
    setSearch('')
    router.get('/eventos', {}, { preserveScroll: true })
  }

  return (
    <AppLayout title="Eventos">
      <div className="pb-16">
        <Hero />

        <section id="categorias" className="border-b border-blue-100 bg-white py-6">
          <CategoryList
            categories={categories}
            selected={selectedCategory}
            onSelect={selectCategory}
          />
        </section>

        <section
          id="eventos"
          className="mx-auto max-w-7xl scroll-mt-20 px-4 pt-12 sm:px-6 lg:px-8"
        >
          <div className="mb-8 flex flex-col gap-4 border-b border-blue-100/80 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-black tracking-tight text-blue-950 sm:text-3xl">
                Próximos eventos
              </h2>
              <p className="mt-1 text-sm font-medium text-slate-600">
                {events.total} {events.total === 1 ? 'evento' : 'eventos'}
                {selectedCategory !== 'Todos' && (
                  <>
                    {' '}en{' '}
                    <span className="font-bold text-blue-900 underline decoration-blue-300">
                      {selectedCategory}
                    </span>
                  </>
                )}
              </p>
            </div>

            <SearchBar value={search} onChange={setSearch} />
          </div>

          {events.data.length > 0 ? (
            <>
              <EventList events={events.data} />
              <Pagination links={events.links} />
            </>
          ) : (
            <EmptyState onReset={resetFilters} />
          )}
        </section>
      </div>
    </AppLayout>
  )
}
