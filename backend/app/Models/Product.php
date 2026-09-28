<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;

class Product extends Model
{
    use HasFactory;

    protected $table = 'product';

    protected $fillable=[
        'category_id',
        'brand_id',
        'name',
        'slug',
        'price_buy',
        'price_sale',
        'image',
        'qty',
        'detail',
        'description',
        'created_by',
        'updated_by',
        'status',
    ];
}
