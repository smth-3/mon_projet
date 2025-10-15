<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Lesson extends Model
{
    use HasFactory;

    protected $fillable = [
        'section_id',
        'title_fr',
        'title_en',
        'slug_fr',
        'slug_en',
        'content_fr',
        'content_en',
        'media_url',
        'lesson_type',
        'order_index',
        'is_published',
        'duration_minutes'
    ];

    protected $casts = [
        'is_published' => 'boolean',
        'duration_minutes' => 'integer',
    ];

    public function section(): BelongsTo
    {
        return $this->belongsTo(Section::class);
    }

    public function quizQuestions(): HasMany
    {
        return $this->hasMany(QuizQuestion::class)->orderBy('order_index');
    }

    // NOUVEAU : Relation vers les complétions de leçons (déjà présente, c'est bon !)
    public function completions(): HasMany
    {
        return $this->hasMany(LessonCompletion::class);
    }
}
