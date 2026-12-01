<?php

namespace App\Http\Middleware;

use App\Models\Event;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    // Datos compartidos con todas las páginas de React
    public function share(Request $request): array
    {
        $user = $request->user();

        return [
            ...parent::share($request),
            'auth' => [
                'user' => $user ? [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                    'roles' => $user->roles()->pluck('name'),
                ] : null,
                'can' => [
                    'createEvent' => $user?->can('create', Event::class) ?? false,
                ],
            ],
            // Mensajes de éxito después de crear, editar o eliminar
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
            ],
        ];
    }
}
