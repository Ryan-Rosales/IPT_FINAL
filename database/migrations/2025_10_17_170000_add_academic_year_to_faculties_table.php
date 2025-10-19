<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasTable('faculties') && !Schema::hasColumn('faculties', 'academicYear')) {
            Schema::table('faculties', function (Blueprint $table) {
                $table->string('academicYear')->nullable()->after('status');
            });
        }
    }

    public function down(): void
    {
        if (Schema::hasTable('faculties') && Schema::hasColumn('faculties', 'academicYear')) {
            Schema::table('faculties', function (Blueprint $table) {
                $table->dropColumn('academicYear');
            });
        }
    }
};
