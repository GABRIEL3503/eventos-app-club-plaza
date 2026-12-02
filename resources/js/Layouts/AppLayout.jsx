
import { useEffect, useState } from 'react'
import { Head, usePage } from '@inertiajs/react'
import { CheckCircle2, X } from 'lucide-react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'

// Estructura común: Header + contenido + Footer + mensaje de éxito
export default function AppLayout({ title, children }) {
  const { flash } = usePage().props
  const [message, setMessage] = useState(flash?.success)

  // Cada vez que llega un mensaje nuevo, se muestra 4 segundos
  useEffect(() => {
    setMessage(flash?.success)
    if (!flash?.success) return
    const timer = setTimeout(() => setMessage(null), 4000)
    return () => clearTimeout(timer)
  }, [flash])

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 font-sans text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {title && <Head title={title} />}
      <Header />

      {message && (
        <div className="fixed right-4 top-20 z-40 flex items-center gap-3 rounded-2xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-lg dark:bg-emerald-700">
          <CheckCircle2 className="h-5 w-5" />
          {message}

          <button
            type="button"
            onClick={() => setMessage(null)}
            aria-label="Cerrar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <main className="flex-grow">{children}</main>

      <Footer />
    </div>
  )
}