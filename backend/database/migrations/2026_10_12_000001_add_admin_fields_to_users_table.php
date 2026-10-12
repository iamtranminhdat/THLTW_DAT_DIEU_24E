<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (!Schema::hasColumn('users', 'phone')) {
            Schema::table('users', fn (Blueprint $table) => $table->string('phone', 30)->nullable());
        }
        if (!Schema::hasColumn('users', 'username')) {
            Schema::table('users', fn (Blueprint $table) => $table->string('username')->nullable()->unique());
        }
        if (!Schema::hasColumn('users', 'address')) {
            Schema::table('users', fn (Blueprint $table) => $table->string('address')->nullable());
        }
        if (!Schema::hasColumn('users', 'image')) {
            Schema::table('users', fn (Blueprint $table) => $table->string('image')->nullable());
        }
        if (!Schema::hasColumn('users', 'status')) {
            Schema::table('users', fn (Blueprint $table) => $table->boolean('status')->default(true));
        }
        if (!Schema::hasColumn('users', 'deleted_at')) {
            Schema::table('users', fn (Blueprint $table) => $table->softDeletes());
        }
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            foreach (['phone', 'username', 'address', 'image', 'status', 'deleted_at'] as $column) {
                if (Schema::hasColumn('users', $column)) {
                    $table->dropColumn($column);
                }
            }
        });
    }
};
