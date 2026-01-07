<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Cv extends Model
{
    protected $guarded = ['id'];

    protected $casts = [
        'settings' => 'array',
        'is_primary' => 'boolean',
    ];

    public function careerProfile()
    {
        return $this->belongsTo(CareerProfile::class);
    }

    public function sections()
    {
        return $this->hasMany(CvSection::class)->orderBy('order');
    }
}
