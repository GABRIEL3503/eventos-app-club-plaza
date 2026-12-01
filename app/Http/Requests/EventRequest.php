<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class EventRequest extends FormRequest
{
    // La autorización se hace en el controlador con la EventPolicy
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        // Al crear la imagen es obligatoria; al editar es opcional
        $imageRequired = $this->route('event') ? 'nullable' : 'required';

        return [
            'title' => ['required', 'string', 'max:255'],
            'description' => ['required', 'string', 'max:2000'],
            'date' => ['required', 'date'],
            'location' => ['required', 'string', 'max:255'],
            'price' => ['required', 'numeric', 'min:0', 'max:99999999'],
            'category_id' => ['required', 'exists:categories,id'],
            'image' => [$imageRequired, 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
        ];
    }

    public function messages(): array
    {
        return [
            'title.required' => 'El título es obligatorio.',
            'title.max' => 'El título no puede superar los 255 caracteres.',
            'description.required' => 'La descripción es obligatoria.',
            'description.max' => 'La descripción no puede superar los 2000 caracteres.',
            'date.required' => 'La fecha es obligatoria.',
            'date.date' => 'La fecha no es válida.',
            'location.required' => 'La ubicación es obligatoria.',
            'price.required' => 'El precio es obligatorio (0 si es gratis).',
            'price.numeric' => 'El precio debe ser un número.',
            'price.min' => 'El precio no puede ser negativo.',
            'category_id.required' => 'Elegí una categoría.',
            'category_id.exists' => 'La categoría elegida no existe.',
            'image.required' => 'La imagen es obligatoria.',
            'image.image' => 'El archivo debe ser una imagen.',
            'image.mimes' => 'La imagen debe ser JPG, PNG o WEBP.',
            'image.max' => 'La imagen no puede pesar más de 2 MB.',
        ];
    }
}
