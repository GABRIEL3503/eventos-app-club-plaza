
import { Link, usePage } from '@inertiajs/react'
import { Plus, CalendarX } from 'lucide-react'
import AppLayout from '../Layouts/AppLayout'
import Pagination from '../Components/Pagination'
import EventActions from '../Components/EventActions'
import { formatDate, formatPrice } from '../utils/format'

// Panel privado: el admin ve todos los eventos, el organizador solo los suyos
export default function Dashboard({ events, isAdmin }) {
  const { auth } = usePage().props

  return (
    <AppLayout title="Mi panel">
      <section className="mx-auto max-w-7xl px-4 py-10 text-slate-900 dark:text-slate-100 sm:px-6 lg:px-8">

        {/* Encabezado */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-blue-950 dark:text-blue-100">
              Mi panel
            </h1>

            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {isAdmin
                ? 'Sos administrador: podés gestionar todos los eventos.'
                : 'Estos son los eventos que creaste.'}
            </p>
          </div>

          {auth.can.createEvent && (
            <Link
              href="/eventos/crear"
              className="inline-flex items-center gap-2 self-start rounded-full bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-800 dark:bg-blue-700 dark:hover:bg-blue-600"
            >
              <Plus className="h-4 w-4" />
              Nuevo evento
            </Link>
          )}
        </div>

        {/* Estado sin eventos */}
        {events.data.length === 0 ? (
          <div className="mt-8 flex flex-col items-center rounded-3xl border-2 border-dashed border-blue-200 bg-white px-6 py-16 text-center dark:border-slate-600 dark:bg-slate-800">
            <CalendarX className="h-10 w-10 text-blue-300 dark:text-blue-400" />

            <p className="mt-3 font-semibold text-blue-950 dark:text-blue-100">
              Todavía no tenés eventos
            </p>

            <p className="text-sm text-slate-600 dark:text-slate-400">
              Creá el primero con el botón "Nuevo evento".
            </p>
          </div>
        ) : (

          /* Tabla de eventos */
          <div className="mt-8 overflow-x-auto rounded-2xl bg-white shadow-sm ring-1 ring-blue-100 dark:bg-slate-800 dark:ring-slate-700">
            <table className="w-full text-left text-sm">

              <thead className="bg-blue-50 text-xs font-bold uppercase tracking-wider text-blue-900 dark:bg-slate-700 dark:text-blue-200">
                <tr>
                  <th className="px-4 py-3">Evento</th>
                  <th className="px-4 py-3">Categoría</th>
                  <th className="px-4 py-3">Fecha</th>
                  <th className="px-4 py-3">Precio</th>
                  {isAdmin && <th className="px-4 py-3">Creado por</th>}
                  <th className="px-4 py-3 text-right">Acciones</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {events.data.map((event) => (
                  <tr
                    key={event.id}
                    className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-700/60"
                  >
                    <td className="px-4 py-3">
                      <Link
                        href={`/eventos/${event.id}`}
                        className="flex items-center gap-3"
                      >
                        <img
                          src={event.image_url}
                          alt=""
                          className="h-12 w-16 shrink-0 rounded-lg object-cover"
                        />

                        <span className="font-semibold text-blue-950 hover:underline dark:text-blue-200">
                          {event.title}
                        </span>
                      </Link>
                    </td>

                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                      {event.category}
                    </td>

                    <td className="px-4 py-3 capitalize text-slate-600 dark:text-slate-300">
                      {formatDate(event.date)}
                    </td>

                    <td className="px-4 py-3 font-semibold text-blue-950 dark:text-blue-200">
                      {formatPrice(event.price)}
                    </td>

                    {isAdmin && (
                      <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                        {event.owner}
                      </td>
                    )}

                    <td className="px-4 py-3">
                      <div className="flex justify-end">
                        <EventActions
                          eventId={event.id}
                          can={event.can}
                          size="sm"
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <Pagination links={events.links} />
      </section>
    </AppLayout>
  )
}
