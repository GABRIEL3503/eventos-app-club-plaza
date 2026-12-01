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
        // 1. Crear categorías
        $this->call(CategorySeeder::class);

        // 2. Crear roles y permisos
        $this->call(RoleSeeder::class);

        // 3. Buscar el rol Administrador
        $adminRole = Role::where('name', 'admin')->firstOrFail();

        // 4. Buscar el rol Organizador
        $organizadorRole = Role::where('name', 'organizador')->firstOrFail();

        // 5. Crear o actualizar el usuario Administrador
        $admin = User::updateOrCreate(
            ['email' => 'admin@clubplaza.com'],
            [
                'name' => 'Administrador',
                'password' => Hash::make('password'),
            ]
        );

        // 6. Asignar el rol Administrador
        $admin->roles()->sync([$adminRole->id]);

        // 7. Crear o actualizar el usuario Organizador
        $organizador = User::updateOrCreate(
            ['email' => 'organizador@clubplaza.com'],
            [
                'name' => 'Organizador',
                'password' => Hash::make('password'),
            ]
        );

        // 8. Asignar el rol Organizador
        $organizador->roles()->sync([$organizadorRole->id]);

        // 9. Cargar eventos de prueba
        $this->call(EventSeeder::class);
    }
}
