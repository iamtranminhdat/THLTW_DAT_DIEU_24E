<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('products', function (Blueprint $table) {
            $table->boolean('is_sale')->default(false)->after('price_sale');
        });

        // Preserve products that were already configured with a valid discount.
        DB::table('products')
            ->whereNotNull('price_sale')
            ->where('price_sale', '>', 0)
            ->whereColumn('price_sale', '<', 'price_buy')
            ->update(['is_sale' => true]);
    }

    public function down(): void
    {
        Schema::table('products', function (Blueprint $table) {
            $table->dropColumn('is_sale');
        });
    }
};
