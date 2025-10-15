<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo; // Nouveau
use Illuminate\Database\Eloquent\Relations\HasOne; // Nouveau

class Enrollment extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'course_id',
        'enrollment_date',
        'completion_date',
        'status',
    ];

    protected $casts = [
        'enrollment_date' => 'datetime',
        'completion_date' => 'datetime',
    ];

    /**
     * Get the user (student) that owns the enrollment.
     */
    public function user(): BelongsTo // Nouveau
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Get the course that owns the enrollment.
     */
    public function course(): BelongsTo // Nouveau
    {
        return $this->belongsTo(Course::class);
    }

    /**
     * Get the certificate associated with the enrollment.
     */
    public function certificate(): HasOne // Nouveau (pour la future table Certificate)
    {
        return $this->hasOne(Certificate::class);
    }


}
