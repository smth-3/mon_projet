<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo; // Nouveau: Importe BelongsTo
use Illuminate\Database\Eloquent\Relations\HasMany; // Nouveau: Importe HasMany
use Illuminate\Database\Eloquent\Relations\BelongsToMany; // Nouveau: Importe BelongsToMany

class Course extends Model
{
    use HasFactory;

    protected $fillable = [
        'category_course_id',
        'user_id',
        'title_fr',
        'title_en',
        'slug_fr',
        'slug_en',
        'description_fr',
        'description_en',
        'price',
        'thumbnail',
        'video_url',
        'status',
        'difficulty_level',
        'duration_minutes',
        'is_paid',
    ];

    protected $casts = [
        'is_paid' => 'boolean',
        'price' => 'decimal:2',
        'duration_minutes' => 'integer',
    ];

    /**
     * Get the category that owns the course.
     */
    public function category(): BelongsTo // Nouveau
    {
        return $this->belongsTo(CategoryCourse::class, 'category_course_id');
    }

    /**
     * Get the instructor that owns the course.
     */
    public function instructor(): BelongsTo // Nouveau
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    /**
     * Get the sections for the course.
     */
    public function sections(): HasMany // Nouveau
    {
        return $this->hasMany(Section::class)->orderBy('order_index');
    }

    /**
     * Get the students enrolled in the course.
     */
    public function students(): BelongsToMany // Nouveau
    {
        return $this->belongsToMany(User::class, 'enrollments', 'course_id', 'user_id')
                    ->withTimestamps()
                    ->withPivot('enrollment_date', 'completion_date', 'status');
    }

    /**
     * Get the enrollments for the course.
     */
    public function enrollments(): HasMany // Nouveau
    {
        return $this->hasMany(Enrollment::class);
    }

    /**
     * Get the reviews for the course.
     */
    public function reviews(): HasMany // Nouveau
    {
        return $this->hasMany(Review::class);
    }

    /**
     * Get the lessons for the course (through sections).
     * Utile si vous voulez toutes les leçons sans passer par les sections
     */
    public function lessons(): HasMany // Nouveau
    {
        return $this->hasMany(Lesson::class)->through('sections'); // Nécessite une relation hasMany à sections
    }

    /**
     * Get the orders for the course.
     */
    // Utile si vous voulez récupérer les commandes associées à ce cours
    public function orders(): HasMany
    {
        return $this->hasMany(Order::class);
    }


}
