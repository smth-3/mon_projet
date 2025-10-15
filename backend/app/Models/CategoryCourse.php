<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany; // Nouveau: Importe HasMany

class CategoryCourse extends Model
{
    use HasFactory;

    protected $fillable = [
        'name_fr',
        'name_en',
        'slug_fr',
        'slug_en',
        'description_fr',
        'description_en',
    ];

    /**
     * Recuperer les cours associés à cette catégorie.
     */
    public function courses(): HasMany // Nouveau
    {
        return $this->hasMany(Course::class);
    }
}
