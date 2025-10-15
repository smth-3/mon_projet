<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Certificate extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id', // Assurez-vous d'avoir une colonne 'user_id' dans votre table 'certificates'
        'enrollment_id',
        'certificate_url',
        'issue_date',
        'expiration_date',
    ];

    protected $casts = [
        'issue_date' => 'date',
        'expiration_date' => 'date',
    ];

    /**
     * Get the enrollment that owns the certificate.
     */
    public function enrollment(): BelongsTo
    {
        return $this->belongsTo(Enrollment::class);
    }

    /**
     * Get the user that owns the certificate. (Si les certificats sont directement liés à l'utilisateur)
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
    // Supprimez la fonction 'certificate()' récursive si elle existe
}
