<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class StudentProfile extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'date_of_birth',
        'phone_number',
        'address',
        'profile_picture_url',
        'enrollment_date',
        'biography',
        'skill_occupation',
        'gender',
        'education_level', // ✅ Nouveau champ
    ];


    protected $casts = [
        'date_of_birth' => 'date',
        'enrollment_date' => 'datetime',
    ];

    /**
     * Get the user that owns the student profile.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}