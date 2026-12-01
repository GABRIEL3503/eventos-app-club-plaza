
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        // 1. Crear las seis categorías existentes
        $categorias = [
            'Fútbol',
            'Básquet',
            'Vóley',
            'Natación',
            'Pádel',
            'Boxeo'
        ];

        foreach ($categorias as $nombre) {
            DB::table('categories')->insertOrIgnore([
                'name' => $nombre,
                'created_at' => now(),
                'updated_at' => now()
            ]);
        }

        // 2. Agregar las nuevas relaciones.
        // user_id será opcional hasta registrar usuarios.
        // category_id se completará con la categoría original.
        Schema::table('events', function (Blueprint $table) {
            $table->foreignId('user_id')
                ->nullable()
                ->after('id')
                ->constrained()
                ->nullOnDelete();

            $table->foreignId('category_id')
                ->nullable()
                ->after('user_id')
                ->constrained()
                ->restrictOnDelete();
        });

        // 3. Recuperar los eventos y asignar sus categorías
        $eventos = DB::table('events')
            ->select('id', 'category')
            ->get();

        foreach ($eventos as $evento) {
            $categoryId = DB::table('categories')
                ->where('name', $evento->category)
                ->value('id');

            if ($categoryId === null) {
                throw new RuntimeException(
                    "No se encontró la categoría: " . $evento->category
                );
            }

            DB::table('events')
                ->where('id', $evento->id)
                ->update(['category_id' => $categoryId]);
        }

        // 4. Eliminar la columna antigua cuando los datos
        // ya están relacionados con categories.
        Schema::table('events', function (Blueprint $table) {
            $table->dropColumn('category');
        });
    }

    public function down(): void
    {
        // Restaurar la columna category original
        Schema::table('events', function (Blueprint $table) {
            $table->string('category')->nullable();
        });

        // Recuperar los nombres de las categorías
        $eventos = DB::table('events')
            ->join('categories', 'events.category_id', '=', 'categories.id')
            ->select('events.id', 'categories.name')
            ->get();

        foreach ($eventos as $evento) {
            DB::table('events')
                ->where('id', $evento->id)
                ->update(['category' => $evento->name]);
        }

        // Eliminar las relaciones
        Schema::table('events', function (Blueprint $table) {
            $table->dropConstrainedForeignId('category_id');
            $table->dropConstrainedForeignId('user_id');
        });
    }
};
