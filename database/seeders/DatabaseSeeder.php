<?php

namespace Database\Seeders;

use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Primero los roles y permisos
        $this->call(RoleSeeder::class);

        // Usuario Administrador: este rol se asigna SOLO desde el seeder
        $admin = User::create([
            'name' => 'Administrador',
            'email' => 'admin@clubplaza.com',
            'password' => Hash::make('password'),
        ]);
        $admin->roles()->attach(Role::where('name', 'admin')->value('id'));

        // Usuario Organizador
        $organizador = User::create([
            'name' => 'Organizador',
            'email' => 'organizador@clubplaza.com',
            'password' => Hash::make('password'),
        ]);
        $organizador->roles()->attach(Role::where('name', 'organizador')->value('id'));

        // Después categorías y eventos (necesitan usuarios)
        $this->call([
            CategorySeeder::class,
            EventSeeder::class,
        ]);
    }
}