import { useState } from 'react'
import { Link, useForm } from '@inertiajs/react'
import { ArrowLeft, ImagePlus } from 'lucide-react'
import AppLayout from '../../Layouts/AppLayout'
import FormField, { inputClass } from '../../Components/FormField'

// Formulario único para crear y editar. Si llega "event", es edición
export default function Form({ event, categories }) {
  const isEdit = Boolean(event)

  const { data, setData, post, processing, errors, progress } = useForm({
    title: event?.title ?? '',
    description: event?.description ?? '',
    date: event?.date ?? '',
    location: event?.location ?? 'Plaza Huincul, Neuquén',
    price: event?.price ?? '',
    category_id: event?.category_id ?? '',
    image: null,
    // Los archivos solo viajan por POST: se simula PUT con _method
    ...(isEdit && { _method: 'put' }),
  })

  const [preview, setPreview] = useState(event?.image_url ?? null)

  const handleImage = (e) => {
    const file = e.target.files[0]
    setData('image', file ?? null)
    setPreview(file ? URL.createObjectURL(file) : event?.image_url ?? null)
  }

  const submit = (e) => {
    e.preventDefault()
    post(isEdit ? `/eventos/${event.id}` : '/eventos', { forceFormData: true })
  }

  return (
    <AppLayout title={isEdit ? 'Editar evento' : 'Nuevo evento'}>
      <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-blue-950 hover:bg-blue-50"
        >
          <ArrowLeft className="h-4 w-4 text-blue-700" />
          Volver al panel
        </Link>

        <form
          onSubmit={submit}
          className="mt-4 space-y-5 rounded-3xl bg-white p-6 shadow-xl ring-1 ring-blue-100 sm:p-8"
        >
          <h1 className="font-display text-2xl font-extrabold text-blue-950">
            {isEdit ? 'Editar evento' : 'Nuevo evento'}
          </h1>

          <FormField label="Título" error={errors.title}>
            <input
              type="text"
              value={data.title}
              onChange={(e) => setData('title', e.target.value)}
              className={inputClass}
            />
          </FormField>

          <FormField label="Descripción" error={errors.description}>
            <textarea
              rows={4}
              value={data.description}
              onChange={(e) => setData('description', e.target.value)}
              className={inputClass}
            />
          </FormField>

          <div className="grid gap-5 sm:grid-cols-2">
            <FormField label="Fecha" error={errors.date}>
              <input
                type="date"
                value={data.date}
                onChange={(e) => setData('date', e.target.value)}
                className={inputClass}
              />
            </FormField>

            <FormField label="Categoría" error={errors.category_id}>
              <select
                value={data.category_id}
                onChange={(e) => setData('category_id', e.target.value)}
                className={inputClass}
              >
                <option value="">Elegí una categoría</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField label="Ubicación" error={errors.location}>
              <input
                type="text"
                value={data.location}
                onChange={(e) => setData('location', e.target.value)}
                className={inputClass}
              />
            </FormField>

            <FormField label="Precio (0 = gratis)" error={errors.price}>
              <input
                type="number"
                min="0"
                step="1"
                value={data.price}
                onChange={(e) => setData('price', e.target.value)}
                className={inputClass}
              />
            </FormField>
          </div>

          <FormField label="Imagen (JPG, PNG o WEBP, máx. 2 MB)" error={errors.image}>
            <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-blue-200 bg-blue-50/40 p-4 text-sm text-blue-900 hover:bg-blue-50">
              {preview ? (
                <img src={preview} alt="Vista previa" className="max-h-56 rounded-xl object-cover" />
              ) : (
                <ImagePlus className="h-8 w-8 text-blue-400" />
              )}
              <span className="font-semibold">
                {preview ? 'Cambiar imagen' : 'Elegir imagen'}
              </span>
              <input
                type="file"
                accept=".jpg,.jpeg,.png,.webp"
                onChange={handleImage}
                className="hidden"
              />
            </label>
            {progress && (
              <progress value={progress.percentage} max="100" className="mt-2 w-full" />
            )}
          </FormField>

          <div className="flex justify-end gap-3 pt-2">
            <Link
              href="/dashboard"
              className="rounded-full px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100"
            >
              Cancelar
            </Link>
            <button
              type="submit"
              disabled={processing}
              className="rounded-full bg-blue-900 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 disabled:opacity-50"
            >
              {processing ? 'Guardando…' : isEdit ? 'Guardar cambios' : 'Crear evento'}
            </button>
          </div>
        </form>
      </section>
    </AppLayout>
  )
}
