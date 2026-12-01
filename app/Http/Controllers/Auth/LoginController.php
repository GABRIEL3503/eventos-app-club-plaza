<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class LoginController extends Controller
{
    // Muestra el formulario de login
    public function create()
    {
        return Inertia::render('Auth/Login');
    }

    // Procesa el login
    public function store(Request $request)
    {
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required'],
        ], [
            'email.required' => 'El email es obligatorio.',
            'email.email' => 'Ingresá un email válido.',
            'password.required' => 'La contraseña es obligatoria.',
        ]);

        if (! Auth::attempt($credentials, $request->boolean('remember'))) {
            return back()->withErrors([
                'email' => 'El email o la contraseña son incorrectos.',
            ]);
        }

        // Seguridad: se genera una sesión nueva después del login
        $request->session()->regenerate();

        return redirect()->intended('/eventos');
    }

    // Cierra la sesión
    public function destroy(Request $request)
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/eventos');
    }
}
