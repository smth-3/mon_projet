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
        Schema::create('courses', function (Blueprint $table) {
            $table->id();
            // Clé étrangère vers la table category_courses
            $table->foreignId('category_course_id')->constrained('category_courses')->onDelete('cascade');
            // Clé étrangère vers la table users (pour l'instructeur qui a créé le cours)
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade'); // L'ID de l'instructeur

            $table->string('title')->unique(); // Titre du cours, doit être unique
            $table->string('slug')->unique(); // Slug pour les URL conviviales
            $table->text('description')->nullable(); // Description détaillée du cours
            $table->decimal('price', 8, 2)->default(0.00); // Prix du cours (ex: 99.99)
            $table->string('thumbnail')->nullable(); // Chemin vers l'image de miniature du cours
            $table->string('video_url')->nullable(); // URL de la vidéo d'introduction du cours
            $table->enum('status', ['draft', 'published', 'archived'])->default('draft'); // Statut du cours
            $table->enum('difficulty_level', ['beginner', 'intermediate', 'advanced'])->default('beginner'); // Niveau de difficulté
            $table->integer('duration_minutes')->nullable(); // Durée estimée du cours en minutes
            $table->boolean('is_paid')->default(true); // Indique si le cours est payant ou gratuit

            $table->timestamps(); // created_at et updated_at
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('courses');
    }
};
