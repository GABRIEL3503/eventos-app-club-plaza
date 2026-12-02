
import { Head, Link, useForm } from '@inertiajs/react'
import Header from '../../Components/Header'
import Footer from '../../Components/Footer'
import FormField, { inputClass } from '../../Components/FormField'

export default function Register() {
  const { data, setData, post, processing, errors, reset } = useForm({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
  })

  const submit = (e) => {
    e.preventDefault()
    post('/register', {
      onFinish: () => reset('password', 'password_confirmation')
    })
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-slate-950">
      <Head title="Crear cuenta" />
      <Header />

      <main className="flex flex-grow items-center justify-center px-4 py-12">
        <form
          onSubmit={submit}
          className="w-full max-w-md space-y-5 rounded-3xl bg-white p-8 shadow-xl ring-1 ring-blue-100 dark:bg-slate-800 dark:ring-slate-700"
        >
          <h1 className="font-display text-2xl font-extrabold text-blue-950 dark:text-blue-100">
            Crear cuenta
          </h1>

          <FormField label="Nombre" error={errors.name}>
            <input
              type="text"
              value={data.name}
              onChange={(e) => setData('name', e.target.value)}
              className={inputClass}
              autoFocus
            />
          </FormField>

          <FormField label="Email" error={errors.email}>
            <input
              type="email"
              value={data.email}
              onChange={(e) => setData('email', e.target.value)}
              className={inputClass}
              autoComplete="username"
            />
          </FormField>

          <FormField label="Contraseña" error={errors.password}>
            <input
              type="password"
              value={data.password}
              onChange={(e) => setData('password', e.target.value)}
              className={inputClass}
              autoComplete="new-password"
            />
          </FormField>

          <FormField label="Repetir contraseña">
            <input
              type="password"
              value={data.password_confirmation}
              onChange={(e) => setData('password_confirmation', e.target.value)}
              className={inputClass}
              autoComplete="new-password"
            />
          </FormField>

          <button
            type="submit"
            disabled={processing}
            className="w-full rounded-full bg-blue-900 py-3 font-semibold text-white transition-colors hover:bg-blue-800 disabled:opacity-50 dark:bg-blue-700 dark:hover:bg-blue-600"
          >
            {processing ? 'Creando cuenta…' : 'Registrarme'}
          </button>

          <p className="text-center text-sm text-slate-600 dark:text-slate-300">
            ¿Ya tenés cuenta?{' '}
            <Link
              href="/login"
              className="font-semibold text-blue-900 hover:underline dark:text-blue-300"
            >
              Iniciá sesión
            </Link>
          </p>
        </form>
      </main>

      <Footer />
    </div>
  )
}
