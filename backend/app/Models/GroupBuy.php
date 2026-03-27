<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class GroupBuy extends Model
{
    protected $fillable = [
        'title',
        'description',
        'image_url',
        'target_count',
        'current_count',
        'deadline',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'deadline' => 'date',
        ];
    }
}
