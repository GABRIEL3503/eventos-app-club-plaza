
import { Link } from '@inertiajs/react'
import { CalendarDays, MapPin } from 'lucide-react'
import { formatDate, formatPrice } from '../utils/format'

function EventCard({ title, category, date, location, image, price, href }) {
  const isFree = Number(price) === 0

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-900/10 dark:bg-slate-800 dark:ring-slate-700">

      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-blue-900 backdrop-blur dark:bg-slate-900/90 dark:text-blue-200">
          {category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">

        <h3 className="font-display text-lg font-bold leading-snug text-blue-950 dark:text-blue-100">
          {title}
        </h3>

        <ul className="mt-3 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">

          <li className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 shrink-0 text-blue-400" />
            <span className="capitalize">{formatDate(date)}</span>
          </li>

          <li className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-blue-400" />
            {location}
          </li>

        </ul>

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">

          <span
            className={`font-display text-lg font-bold ${
              isFree
                ? 'text-emerald-600 dark:text-emerald-400'
                : 'text-blue-950 dark:text-blue-200'
            }`}
          >
            {formatPrice(price)}
          </span>

          <Link
            href={href}
            className="rounded-full bg-blue-900 px-5 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-800 dark:bg-blue-700 dark:hover:bg-blue-600"
          >
            Ver evento
          </Link>

        </div>
      </div>
    </article>
  )
}

export default EventCard
