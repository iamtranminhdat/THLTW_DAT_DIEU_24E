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
            'image'       => $this->image
                ? asset('images/product/' . $this->image)
                : null,
            'qty'         => $this->qty,
            'detail'      => $this->detail,
            'description' => $this->description,
            'created_by'  => $this->created_by,
            'updated_by'  => $this->updated_by,
            'status'      => $this->status,
        ];
    }
}