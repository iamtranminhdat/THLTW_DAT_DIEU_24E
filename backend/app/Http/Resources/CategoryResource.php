<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class CategoryResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'             => $this->id,
            'name'           => $this->name,
            'slug'           => $this->slug,
            'image'          => $this->imageUrl(),
            'parent_id'      => $this->parent_id,
            'sort_order'     => $this->sort_order,
            'description'    => $this->description,
            'status'         => $this->status,
            'products_count' => $this->products_count ?? 0,
            'deleted_at'     => $this->deleted_at,
            'parent'         => $this->whenLoaded('parent', fn() => $this->parent
                ? ['id' => $this->parent->id, 'name' => $this->parent->name]
                : null),
        ];
    }

    private function imageUrl(): ?string
    {
        $image = $this->image;

        // Không có ảnh, hoặc dữ liệu hỏng (đường dẫn file tạm của PHP)
        if (!$image || str_contains($image, '.tmp') || str_contains($image, '\\')) {
            return null;
        }

        if (str_starts_with($image, 'http')) {
            return $image;
        }

        // Cột lưu cả thư mục (images/category/x.jpg) hoặc chỉ tên file (x.jpg)
        return str_contains($image, '/')
            ? asset($image)
            : asset('images/category/' . $image);
    }
}
