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
        Schema::create('instructor_profiles', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->unique()->constrained()->onDelete('cascade'); // Lien vers la table users
            $table->text('bio')->nullable();
            $table->string('specialization')->nullable();
            $table->text('qualifications')->nullable();
            $table->string('phone_number')->nullable();
            $table->string('address')->nullable();
            $table->string('profile_picture_url')->nullable(); // URL de l'image de profil
            $table->decimal('hourly_rate', 8, 2)->nullable(); // Taux horaire, ex: 100.00
            $table->boolean('is_approved')->default(false); // NOUVEAU: Champ d'approbation

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('instructor_profiles');
    }
};
