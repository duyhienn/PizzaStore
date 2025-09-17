<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\MenuItem;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class CategoriesTableSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $categories = [
            'Pasta',
            'Desserts',
            'Beverages',
            'Sauces',
            'Appetizers',
        ];
        foreach ($categories as $categoryName) {
            Category::factory()
                ->has(MenuItem::factory()->count(3))
                ->create(['name' => $categoryName]);
        }
    }
}
