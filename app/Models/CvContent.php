<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CvContent extends Model
{
    protected $table = 'cv_content';
    protected $guarded = ['id'];

    public function section()
    {
        return $this->belongsTo(CvSection::class, 'cv_section_id');
    }

    public function contentable()
    {
        return $this->morphTo();
    }
}
