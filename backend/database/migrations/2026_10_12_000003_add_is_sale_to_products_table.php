<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (!Schema::hasColumn('products', 'is_sale')) {
            Schema::table('products', fn (Blueprint $table) => $table->boolean('is_sale')->default(false));
        }

        DB::table('products')
            ->whereNotNull('price_sale')
            ->where('price_sale', '>', 0)
            ->whereColumn('price_sale', '<', 'price_buy')
            ->update(['is_sale' => true]);
    }

    public function down(): void
    {
        if (Schema::hasColumn('products', 'is_sale')) {
            Schema::table('products', fn (Blueprint $table) => $table->dropColumn('is_sale'));
        }
    }
};
