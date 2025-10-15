<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo; // Nouveau
use Illuminate\Database\Eloquent\Relations\HasMany; // Nouveau

class Section extends Model
{
    use HasFactory;

    protected $fillable = [
        'course_id',
        'title_fr',
        'title_en',
        'description_fr',
        'description_en',
        'order_index',
    ];

    /**
     * Get the course that owns the section.
     */
    public function course(): BelongsTo // Nouveau
    {
        return $this->belongsTo(Course::class);
    }

    /**
     * Get the lessons for the section.
     */
    public function lessons(): HasMany // Nouveau
    {
        return $this->hasMany(Lesson::class)->orderBy('order_index');
    }
}
