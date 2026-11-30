<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
 public function up(): void
{
    Schema::table('events', function (Blueprint $table) {
        $table->dropColumn('category');
        $table->foreignId('user_id')->after('id')->constrained()->cascadeOnDelete();
        $table->foreignId('category_id')->after('user_id')->constrained()->restrictOnDelete();
    });
}

public function down(): void
{
    Schema::table('events', function (Blueprint $table) {
        $table->dropConstrainedForeignId('category_id');
        $table->dropConstrainedForeignId('user_id');
        $table->string('category');
    });
}
};
