<?php

namespace App\Data;

use App\Casts\JsonArrayCast;
use Illuminate\Http\UploadedFile;
use Spatie\LaravelData\Attributes\Validation\ArrayType;
use Spatie\LaravelData\Attributes\Validation\BooleanType;
use Spatie\LaravelData\Data;
use Spatie\LaravelData\DataCollection;
use Spatie\LaravelData\Support\Validation\ValidationContext;
use Spatie\LaravelData\Attributes\Validation\File;
use Spatie\LaravelData\Attributes\WithCast;


class MenuItemUpdateRequest extends Data
{
    public function __construct(
        public string $name,
        public string $description,
        public ?float $price,
        #[File]
        public ?UploadedFile $image,
        #[BooleanType]
        public bool $is_active,
        public int $category_id,
    ) {}

    public static function rules(ValidationContext $context): array
    {
        return [
            'name' => 'nullable|string|max:255',
            'description' => 'nullable|string|max:1000',
            'image' => 'nullable|file|mimes:jpg,jpeg,png|max:2048', // Định dạng và kích thước
            'is_active' => 'nullable|boolean',
            'category_id' => 'nullable|integer|string|exists:categories,id',
        ];
    }

    public static function messages(...$args): array
    {
        return [
            'image.file' => 'Image must be a file.',
            'image.mimes' => 'Image must be a jpg, jpeg, or png file.',
            'image.max' => 'Image size must not exceed 2MB.',
        ];
    }
}
