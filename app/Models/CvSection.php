<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Cv;
use App\Models\CvContent;

class CvSection extends Model
{
    protected $guarded = ['id'];

    protected $casts = [
        'is_visible' => 'boolean',
    ];

    public function cv()
    {
        return $this->belongsTo(Cv::class);
    }

    public function contents()
    {
        return $this->hasMany(CvContent::class)->orderBy('order');
    }
}
