<?php

namespace Database\Seeders;

use App\Models\Permission;
use App\Models\Role;
use Illuminate\Database\Seeder;

class RoleSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Crear los permisos
        $permissions = [
            'events.create'     => 'Crear eventos',
            'events.update.any' => 'Editar cualquier evento',
            'events.delete.any' => 'Eliminar cualquier evento',
            'events.update.own' => 'Editar eventos propios',
            'events.delete.own' => 'Eliminar eventos propios',
        ];

        foreach ($permissions as $name => $label) {
            Permission::create(['name' => $name, 'label' => $label]);
        }

        // 2. Crear los roles
        $admin = Role::create(['name' => 'admin', 'label' => 'Administrador']);
        $organizador = Role::create(['name' => 'organizador', 'label' => 'Organizador']);

        // 3. Asignar permisos a cada rol (se guarda en permission_role)
        // Admin: puede editar y eliminar CUALQUIER evento
        $admin->permissions()->attach(
            Permission::whereIn('name', [
                'events.create', 'events.update.any', 'events.delete.any',
            ])->pluck('id')
        );

        // Organizador: solo puede editar y eliminar SUS eventos
        $organizador->permissions()->attach(
            Permission::whereIn('name', [
                'events.create', 'events.update.own', 'events.delete.own',
            ])->pluck('id')
        );
    }
}