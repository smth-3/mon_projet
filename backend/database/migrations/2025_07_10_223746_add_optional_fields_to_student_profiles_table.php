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
            // Ajoutez ces lignes si elles n'existent pas
            $table->string('profile_picture_url')->nullable()->after('address');
            $table->text('biography')->nullable()->after('profile_picture_url');
            $table->string('skill_occupation')->nullable()->after('biography');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('student_profiles', function (Blueprint $table) {
            // Supprimez ces lignes si vous annulez la migration
            $table->dropColumn(['profile_picture_url', 'biography', 'skill_occupation']);
        });
    }
};