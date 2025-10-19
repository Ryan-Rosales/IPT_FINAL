<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            if (!Schema::hasColumn('users', 'admin_id')) $table->string('admin_id')->nullable()->after('status');
            if (!Schema::hasColumn('users', 'employee_number')) $table->string('employee_number')->nullable()->after('admin_id');
            if (!Schema::hasColumn('users', 'username')) $table->string('username')->nullable()->after('employee_number');
            if (!Schema::hasColumn('users', 'user_ref_id')) $table->unsignedBigInteger('user_ref_id')->nullable()->after('username');
            if (!Schema::hasColumn('users', 'first_name')) $table->string('first_name')->nullable()->after('user_ref_id');
            if (!Schema::hasColumn('users', 'last_name')) $table->string('last_name')->nullable()->after('first_name');
            if (!Schema::hasColumn('users', 'position')) $table->string('position')->nullable()->after('last_name');
            if (!Schema::hasColumn('users', 'phone')) $table->string('phone')->nullable()->after('position');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            foreach (['admin_id','employee_number','username','user_ref_id','first_name','last_name','position','phone'] as $col) {
                if (Schema::hasColumn('users', $col)) {
                    $table->dropColumn($col);
                }
            }
        });
    }
};
