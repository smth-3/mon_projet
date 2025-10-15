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
        Schema::table('student_profiles', function (Blueprint $table) {
            if (!Schema::hasColumn('student_profiles', 'profile_picture_url')) {
                $table->string('profile_picture_url')->nullable()->after('address');
            }
            if (!Schema::hasColumn('student_profiles', 'biography')) {
                $table->text('biography')->nullable()->after('profile_picture_url');
            }
            if (!Schema::hasColumn('student_profiles', 'skill_occupation')) {
                $table->string('skill_occupation')->nullable()->after('biography');
            }
        });
    }


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('student_profiles');
    }
};
