<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo; // Nouveau

class Review extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'course_id',
        'rating',
        'comment',
    ];

    protected $casts = [
        'rating' => 'integer',
    ];

    /**
     * Get the user that owns the review.
     */
    public function user(): BelongsTo // Nouveau
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Get the course that owns the review.
     */
    public function course(): BelongsTo // Nouveau
    {
        return $this->belongsTo(Course::class);
    }
}
