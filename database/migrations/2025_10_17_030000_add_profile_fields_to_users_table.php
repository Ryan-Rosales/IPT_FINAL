<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up()
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('admin_id')->nullable()->after('id');
            $table->string('employee_number')->nullable()->after('admin_id');
            $table->string('username')->nullable()->after('name');
            $table->unsignedBigInteger('user_ref_id')->nullable()->after('username');
            $table->string('first_name')->nullable()->after('user_ref_id');
            $table->string('last_name')->nullable()->after('first_name');
            $table->string('position')->nullable()->after('last_name');
            $table->string('phone')->nullable()->after('position');
        });
    }

    public function down()
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn([
                'admin_id',
                'employee_number',
                'username',
                'user_ref_id',
                'first_name',
                'last_name',
                'position',
                'phone',
            ]);
        });
    }
};
