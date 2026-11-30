<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::create([
            'name' => 'Administrador',
            'email' => 'admin@clubplaza.com',
            'password' => Hash::make('password'),
        ]);

        User::create([
            'name' => 'Organizador',
            'email' => 'organizador@clubplaza.com',
            'password' => Hash::make('password'),
        ]);

        $this->call([
            CategorySeeder::class,
            EventSeeder::class,
        ]);
    }
}