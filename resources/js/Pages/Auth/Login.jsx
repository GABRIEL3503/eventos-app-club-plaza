import { Head, Link, useForm } from '@inertiajs/react'
import Header from '../../Components/Header'
import Footer from '../../Components/Footer'
import FormField, { inputClass } from '../../Components/FormField'

export default function Login() {
  const { data, setData, post, processing, errors, reset } = useForm({
    email: '',
    password: '',
    remember: false,
  })

  const submit = (e) => {
    e.preventDefault()
    post('/login', { onFinish: () => reset('password') })
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Head title="Iniciar sesión" />
      <Header />

      <main className="flex flex-grow items-center justify-center px-4 py-12">
        <form
          onSubmit={submit}
          className="w-full max-w-md space-y-5 rounded-3xl bg-white p-8 shadow-xl ring-1 ring-blue-100"
        >
          <h1 className="font-display text-2xl font-extrabold text-blue-950">Iniciar sesión</h1>

          <FormField label="Email" error={errors.email}>
            <input
              type="email"
              value={data.email}
              onChange={(e) => setData('email', e.target.value)}
              className={inputClass}
              autoComplete="username"
              autoFocus
            />
          </FormField>

          <FormField label="Contraseña" error={errors.password}>
            <input
              type="password"
              value={data.password}
              onChange={(e) => setData('password', e.target.value)}
              className={inputClass}
              autoComplete="current-password"
            />
          </FormField>

          <label className="flex items-center gap-2 text-sm text-slate-600">
            <input
              type="checkbox"
              checked={data.remember}
              onChange={(e) => setData('remember', e.target.checked)}
            />
            Recordarme
          </label>

          <button
            type="submit"
            disabled={processing}
            className="w-full rounded-full bg-blue-900 py-3 font-semibold text-white transition-colors hover:bg-blue-800 disabled:opacity-50"
          >
            {processing ? 'Ingresando…' : 'Ingresar'}
          </button>

          <p className="text-center text-sm text-slate-600">
            ¿No tenés cuenta?{' '}
            <Link href="/register" className="font-semibold text-blue-900 hover:underline">
              Registrate
            </Link>
          </p>
        </form>
      </main>

      <Footer />
    </div>
  )
}
