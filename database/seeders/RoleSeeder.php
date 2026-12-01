<?php

namespace Database\Seeders;

use App\Models\Permission;
use App\Models\Role;
use Illuminate\Database\Seeder;

class RoleSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Crear o actualizar los permisos
        $permissions = [
            'events.create'     => 'Crear eventos',
            'events.update.any' => 'Editar cualquier evento',
            'events.delete.any' => 'Eliminar cualquier evento',
            'events.update.own' => 'Editar eventos propios',
            'events.delete.own' => 'Eliminar eventos propios',
        ];

        foreach ($permissions as $name => $label) {
            Permission::updateOrCreate(
                ['name' => $name],
                ['label' => $label]
            );
        }

        // 2. Crear o actualizar los roles
        $admin = Role::updateOrCreate(
            ['name' => 'admin'],
            ['label' => 'Administrador']
        );

        $organizador = Role::updateOrCreate(
            ['name' => 'organizador'],
            ['label' => 'Organizador']
        );

        // 3. Asignar permisos al Administrador
        $admin->permissions()->sync(
            Permission::whereIn('name', [
                'events.create',
                'events.update.any',
                'events.delete.any',
            ])->pluck('id')
        );

        // 4. Asignar permisos al Organizador
        $organizador->permissions()->sync(
            Permission::whereIn('name', [
                'events.create',
                'events.update.own',
                'events.delete.own',
            ])->pluck('id')
        );
    }
}
