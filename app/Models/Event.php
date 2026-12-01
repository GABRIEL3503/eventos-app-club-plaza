<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class Event extends Model
{
    protected $fillable = [
        'user_id', 'category_id', 'title', 'description',
        'date', 'location', 'image', 'price',
    ];

    // Se agrega image_url al JSON que recibe React
    protected $appends = ['image_url'];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    // URL lista para usar en <img>:
    // - imágenes del seeder: "/images/..." (carpeta public)
    // - imágenes subidas: "events/xxx.jpg" (storage/app/public/events)
    public function getImageUrlAttribute(): ?string
    {
        if (! $this->image) {
            return null;
        }

        if (str_starts_with($this->image, '/') || str_starts_with($this->image, 'http')) {
            return $this->image;
        }

        return '/storage/' . $this->image;
    }

    // Borra la imagen del disco si fue subida por un usuario
    public function deleteStoredImage(): void
    {
        if ($this->image && ! str_starts_with($this->image, '/')) {
            Storage::disk('public')->delete($this->image);
        }
    }
}
