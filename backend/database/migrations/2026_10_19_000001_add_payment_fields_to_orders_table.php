<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('orders')) {
            return;
        }

        Schema::table('orders', function (Blueprint $table) {
            if (! Schema::hasColumn('orders', 'payment_method')) {
                $table->string('payment_method', 32)->default('cod')->after('note');
            }
            if (! Schema::hasColumn('orders', 'payment_status')) {
                $table->string('payment_status', 32)->default('unpaid')->after('payment_method');
            }
            if (! Schema::hasColumn('orders', 'shipping_fee')) {
                $table->unsignedInteger('shipping_fee')->default(0)->after('payment_status');
            }
        });
    }

    public function down(): void
    {
        if (! Schema::hasTable('orders')) {
            return;
        }

        Schema::table('orders', function (Blueprint $table) {
            $columns = [];
            if (Schema::hasColumn('orders', 'payment_status')) {
                $columns[] = 'payment_status';
            }
            if (Schema::hasColumn('orders', 'payment_method')) {
                $columns[] = 'payment_method';
            }
            if (Schema::hasColumn('orders', 'shipping_fee')) {
                $columns[] = 'shipping_fee';
            }
            if ($columns) {
                $table->dropColumn($columns);
            }
        });
    }
};
