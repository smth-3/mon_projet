<?php

namespace App\Models;

use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use Spatie\Permission\Traits\HasRoles; // Importe le trait HasRoles
use Illuminate\Database\Eloquent\Relations\HasOne; // Pour studentProfile et instructorProfile
use Illuminate\Database\Eloquent\Relations\HasMany; // Pour createdCourses, enrollments, reviews, certificates
use Illuminate\Database\Eloquent\Relations\BelongsToMany; // Pour courses (via enrollments)


class User extends Authenticatable implements MustVerifyEmail
{
    use HasApiTokens, HasFactory, Notifiable, HasRoles;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'name',
        'email',
        'password',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var array<int, string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'email_verified_at' => 'datetime',
        'password' => 'hashed',
    ];

    // Relations

    /**
     * Get the student profile associated with the user.
     */
    public function studentProfile(): HasOne
    {
        return $this->hasOne(StudentProfile::class);
    }

    /**
     * Get the instructor profile associated with the user.
     */
    public function instructorProfile(): HasOne
    {
        return $this->hasOne(InstructorProfile::class);
    }

    /**
     * Get the courses created by the instructor.
     */
    public function createdCourses(): HasMany
    {
        return $this->hasMany(Course::class, 'user_id');
    }

    /**
     * Get the enrollments for the user (student).
     * C'est la relation directe avec la table 'enrollments'.
     */
    public function enrollments(): HasMany // <-- NOUVEAU : Ajoute cette relation
    {
        return $this->hasMany(Enrollment::class);
    }

    /**
     * Get the courses the user is enrolled in (through the enrollments table).
     * Utilisez cette relation si vous voulez les objets Course directement.
     */
    public function enrolledCourses(): BelongsToMany
    {
        return $this->belongsToMany(Course::class, 'enrollments', 'user_id', 'course_id')
                    ->withPivot('enrollment_date', 'completion_date', 'status')
                    ->withTimestamps();
    }

    /**
     * Get the reviews submitted by the user.
     */
    public function reviews(): HasMany
    {
        return $this->hasMany(Review::class);
    }

    /**
     * Get the certificates earned by the user.
     */
    public function certificates(): HasMany
    {
        return $this->hasMany(Certificate::class);
    }

    /**
     * Get the lesson completions for the user.
     */
    public function lessonCompletions(): HasMany
    {
        return $this->hasMany(LessonCompletion::class);
    }
}
