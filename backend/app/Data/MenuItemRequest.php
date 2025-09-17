<?php

namespace App\Data;


use Illuminate\Http\UploadedFile;
use Spatie\LaravelData\Data;
use Spatie\LaravelData\Support\Validation\ValidationContext;
use Spatie\LaravelData\Attributes\Validation\File;
class MenuItemRequest extends Data
{
    public function __construct(
        public string $name,
        public string $description,
        public ?float $price,
        #[File]
        public UploadedFile $image,
        public string|int $category_id,
    ) {}

    public static function rules(ValidationContext $context): array
    {
        return [
            'name' => 'required|string|max:255',
            'description' => 'required|string|max:1000',
            'image' => 'required|file|mimes:jpg,jpeg,png|max:2048', // Định dạng và kích thước
            'category_id' => 'required|string',
        ];
    }

    public static function messages(...$args): array
    {
        return [
            'category_id.required' => 'The category field is required.',
            'image.required' => 'Image is required.',
            'image.file' => 'Image must be a file.',
            'image.mimes' => 'Image must be a jpg, jpeg, or png file.',
            'image.max' => 'Image size must not exceed 2MB.',
        ];
    }
}
