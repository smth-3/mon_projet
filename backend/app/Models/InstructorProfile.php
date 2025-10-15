<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo; // Importe BelongsTo

class InstructorProfile extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'bio',
        'specialization',
        'qualifications',
        'phone_number',
        'address',
        'profile_picture_url',
        'hourly_rate',
        'is_approved', // NOUVEAU: Ajouté ici
    ];

    protected $casts = [
        'is_approved' => 'boolean', // NOUVEAU: Cast en booléen
        'hourly_rate' => 'decimal:2',
    ];

    /**
     * Get the user that owns the instructor profile.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
