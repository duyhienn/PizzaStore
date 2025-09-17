<?php

namespace Database\Seeders;

use App\Models\MenuItemSize;
use App\Models\Size;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class SizesTableSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $sizes = [
            'Small',
            'Medium',
            'Large',
        ];

        foreach ($sizes as $size) {
            Size::factory()
                ->has(MenuItemSize::factory())
                ->create(['name' => $size]);
        }
    }
}
