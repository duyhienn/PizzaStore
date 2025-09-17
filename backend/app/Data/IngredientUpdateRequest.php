<?php

namespace App\Data;
use Illuminate\Http\UploadedFile;
use Spatie\LaravelData\Data;
use Spatie\LaravelData\Support\Validation\ValidationContext;
use Spatie\LaravelData\Attributes\Validation\File;

class IngredientUpdateRequest extends Data
{
    public function __construct(
        public string $name,
        #[File]
        public ?UploadedFile $image,
    ) {}

    public static function rules(ValidationContext $context): array
    {
        return [
            'name' => 'required|string|max:255',
            'image' => 'nullable|file|mimes:jpg,jpeg,png|max:2048', // Định dạng và kích thước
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
