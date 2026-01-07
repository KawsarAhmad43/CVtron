<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasFactory, Notifiable;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'email',
        'password',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }
    public function careerProfiles()
    {
        return $this->hasMany(CareerProfile::class);
    }

    public function personalInfos()
    {
        return $this->hasMany(PersonalInfo::class);
    }

    public function educations()
    {
        return $this->hasMany(Education::class);
    }

    public function experiences()
    {
        return $this->hasMany(Experience::class);
    }

    public function projects()
    {
        return $this->hasMany(Project::class);
    }

    public function achievements()
    {
        return $this->hasMany(Achievement::class);
    }

    public function certifications()
    {
        return $this->hasMany(Certification::class);
    }

    public function trainings()
    {
        return $this->hasMany(Training::class);
    }

    public function hobbies()
    {
        return $this->hasMany(Hobby::class);
    }

    public function references()
    {
        return $this->hasMany(Reference::class);
    }

    public function skillCategories()
    {
        return $this->hasMany(SkillCategory::class)->orderBy('order');
    }
}
