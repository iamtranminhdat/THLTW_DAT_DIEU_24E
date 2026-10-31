<?php
namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProductResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'          => $this->id,
            'category_id' => $this->category_id,
            'brand_id'    => $this->brand_id,
            'name'        => $this->name,
            'slug'        => $this->slug,
            'price_buy'   => $this->price_buy,
            'price_sale'  => $this->price_sale,
            'is_sale'     => (bool) $this->is_sale,
            'image'       => $this->image
                ? (str_starts_with($this->image, 'http')
                    ? $this->image
                    : (str_contains($this->image, '/')
                        ? asset($this->image)
                        : asset('brand/' . $this->image)))
                : null,
            'qty'         => $this->qty,
            'detail'      => $this->detail,
            'description' => $this->description,
            'created_by'  => $this->created_by,
            'updated_by'  => $this->updated_by,
            'status'      => $this->status,
            'deleted_at'  => $this->deleted_at,
            'reviews_avg_rating' => array_key_exists('reviews_avg_rating', $this->resource->getAttributes())
                ? round((float) $this->reviews_avg_rating, 1)
                : null,
            'reviews_count' => $this->when(isset($this->reviews_count), (int) $this->reviews_count),
            'category'    => $this->whenLoaded('category', fn () => $this->category
                ? ['id' => $this->category->id, 'name' => $this->category->name]
                : null),
            'brand'       => $this->whenLoaded('brand', fn () => $this->brand
                ? ['id' => $this->brand->id, 'name' => $this->brand->name]
                : null),
        ];
    }
}
