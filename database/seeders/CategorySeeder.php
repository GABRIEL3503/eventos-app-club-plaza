<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            ['name' => 'Fútbol',   'icon' => 'ShieldBan',  'description' => 'Partidos y entrenamientos de fútbol'],
            ['name' => 'Básquet',  'icon' => 'SportShoe',  'description' => 'Encuentros y torneos de básquet'],
            ['name' => 'Vóley',    'icon' => 'Volleyball', 'description' => 'Partidos y torneos de vóley'],
            ['name' => 'Natación', 'icon' => 'Waves',      'description' => 'Competencias y actividades acuáticas'],
            ['name' => 'Pádel',    'icon' => 'Trophy',     'description' => 'Partidos y torneos de pádel'],
            ['name' => 'Boxeo',    'icon' => 'Dumbbell',   'description' => 'Entrenamientos y encuentros de boxeo'],
        ];

        foreach ($categories as $category) {
            Category::updateOrCreate(
                ['name' => $category['name']],
                [
                    'icon' => $category['icon'],
                    'description' => $category['description'],
                ]
            );
        }
    }
}
