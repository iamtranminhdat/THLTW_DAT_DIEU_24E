<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class CategoryResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'          => $this->id,
            'name'        => $this->name,
            'slug'        => $this->slug,
            'image'       => $this->image
                ? asset('images/category/' . $this->image)
                : null,
            'parent_id'   => $this->parent_id,
            'sort_order'  => $this->sort_order,
            'description' => $this->description,
            'status'      => $this->status,
            'parent'      => new CategoryResource($this->whenLoaded('parent')),
        ];
    }
}
