<?php

use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\Auth\RegisterController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\EventController;
use Illuminate\Support\Facades\Route;

// Rutas públicas
Route::redirect('/', '/eventos');
Route::get('/eventos', [EventController::class, 'index']);

// Solo invitados (si ya inició sesión, no puede entrar)
Route::middleware('guest')->group(function () {
    Route::get('/login', [LoginController::class, 'create'])->name('login');
    Route::post('/login', [LoginController::class, 'store']);
    Route::get('/register', [RegisterController::class, 'create'])->name('register');
    Route::post('/register', [RegisterController::class, 'store']);
});

// Solo usuarios logueados
Route::middleware('auth')->group(function () {
    Route::post('/logout', [LoginController::class, 'destroy'])->name('logout');

    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    // CRUD de eventos (protegido con auth + EventPolicy)
    Route::get('/eventos/crear', [EventController::class, 'create']);
    Route::post('/eventos', [EventController::class, 'store']);
    Route::get('/eventos/{event}/editar', [EventController::class, 'edit']);
    Route::put('/eventos/{event}', [EventController::class, 'update']);
    Route::delete('/eventos/{event}', [EventController::class, 'destroy']);
});

// Detalle público (va al final para no pisar /eventos/crear)
Route::get('/eventos/{event}', [EventController::class, 'show'])->whereNumber('event');
