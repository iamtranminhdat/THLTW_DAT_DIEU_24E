<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;

class Product extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable=[
        'category_id',
        'brand_id',
        'name',
        'slug',
        'price_buy',
        'price_sale',
        'is_sale',
        'image',
        'qty',
        'detail',
        'description',
        'created_by',
        'updated_by',
        'status',
    ];

    protected $casts = [
        'category_id' => 'integer',
        'brand_id' => 'integer',
        'price_buy' => 'float',
        'price_sale' => 'float',
        'is_sale' => 'boolean',
        'qty' => 'integer',
        'status' => 'integer',
    ];

    public function category()
    {
        return $this->belongsTo(Category::class, 'category_id');
    }
    public function brand()
    {
        return $this->belongsTo(Brand::class, 'brand_id');
    }

    public function reviews()
    {
        return $this->hasMany(ProductReview::class, 'product_id')->where('is_visible', true);
    }
}
