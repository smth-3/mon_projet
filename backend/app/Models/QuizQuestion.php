<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo; // Nouveau
use Illuminate\Database\Eloquent\Relations\HasMany; // Nouveau

class QuizQuestion extends Model
{
    use HasFactory;

    protected $fillable = [
        'lesson_id',
        'course_id', // Peut être lié à un cours entier aussi
        'question_text_en',
        'question_text_fr',
        'question_type',
        'order_index',
    ];

    /**
     * Get the lesson that owns the quiz question.
     */
    public function lesson(): BelongsTo // Nouveau
    {
        return $this->belongsTo(Lesson::class);
    }

    /**
     * Get the course that owns the quiz question (if not lesson-specific).
     */
    public function course(): BelongsTo // Nouveau
    {
        return $this->belongsTo(Course::class);
    }

    /**
     * Get the answers for the quiz question.
     */
    public function answers(): HasMany // Nouveau
    {
        return $this->hasMany(QuizAnswer::class);
    }
}
