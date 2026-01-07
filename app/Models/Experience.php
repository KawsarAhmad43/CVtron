<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\User;

class Experience extends Model
{
    protected $guarded = ['id'];

    protected $casts = [
        'contributions' => 'array',
        'stacks' => 'array',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
