<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        $adminEmail = config('admin.email');

        if ($adminEmail && Schema::hasColumn('users', 'role')) {
            DB::table('users')
                ->where('email', $adminEmail)
                ->update(['role' => 'admin']);
        }
    }

    public function down(): void
    {
        $adminEmail = config('admin.email');

        if ($adminEmail && Schema::hasColumn('users', 'role')) {
            DB::table('users')
                ->where('email', $adminEmail)
                ->where('role', 'admin')
                ->update(['role' => 'customer']);
        }
    }
};
