import { useState } from 'react'
import { Link, usePage } from '@inertiajs/react'
import { Menu, X, User, LogOut, LayoutDashboard } from 'lucide-react'
import Logo from './Logo'

const links = [
  { label: 'Inicio', href: '/eventos#inicio' },
  { label: 'Eventos', href: '/eventos#eventos' },
]

function Header({ onNavigate }) {
  const [open, setOpen] = useState(false)
  // Usuario logueado (llega desde HandleInertiaRequests)
  const { auth } = usePage().props
  const user = auth?.user

  return (
    <header className="sticky top-0 z-30 border-b border-blue-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo onClick={onNavigate} />

        {/* Navegación escritorio */}
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={onNavigate}
              className="text-sm font-semibold text-slate-700 transition-colors hover:text-blue-900"
            >
              {link.label}
            </a>
          ))}

          {user ? (
            <div className="flex items-center gap-4">
              <Link
                href="/dashboard"
                className="flex items-center gap-2 text-sm font-semibold text-slate-700 transition-colors hover:text-blue-900"
              >
                <LayoutDashboard className="h-4 w-4" />
                Mi panel
              </Link>
              <span className="text-sm font-semibold text-blue-950">Hola, {user.name}</span>
              <Link
                href="/logout"
                method="post"
                as="button"
                className="flex items-center gap-2 rounded-full border border-blue-200 px-4 py-2 text-sm font-semibold text-blue-900 transition-colors hover:bg-blue-50"
              >
                <LogOut className="h-4 w-4" />
                Salir
              </Link>
            </div>
          ) : (
            <Link
              href="/login"
              className="flex items-center gap-2 rounded-full bg-blue-900 px-5 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-800"
            >
              <User className="h-4 w-4" />
              Iniciar sesión
            </Link>
          )}
        </nav>

        {/* Botón menú mobile */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-blue-950 hover:bg-blue-50 md:hidden"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Navegación mobile */}
      {open && (
        <nav className="border-t border-blue-100 bg-white px-4 pb-4 md:hidden">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => {
                setOpen(false)
                onNavigate?.()
              }}
              className="block rounded-lg px-3 py-3 font-semibold text-slate-800 hover:bg-blue-50 hover:text-blue-900"
            >
              {link.label}
            </a>
          ))}

          {user && (
            <Link
              href="/dashboard"
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-3 font-semibold text-slate-800 hover:bg-blue-50 hover:text-blue-900"
            >
              Mi panel
            </Link>
          )}

          {user ? (
            <Link
              href="/logout"
              method="post"
              as="button"
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-full border border-blue-200 px-5 py-3 text-sm font-semibold text-blue-900 hover:bg-blue-50"
            >
              <LogOut className="h-4 w-4" />
              Salir ({user.name})
            </Link>
          ) : (
            <Link
              href="/login"
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-blue-900 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800"
            >
              <User className="h-4 w-4" />
              Iniciar sesión
            </Link>
          )}
        </nav>
      )}
    </header>
  )
}

export default Header
