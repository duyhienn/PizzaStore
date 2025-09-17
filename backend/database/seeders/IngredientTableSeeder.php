<?php

namespace Database\Seeders;

use App\Models\Ingredient;
use App\Models\MenuItemIngredient;
use Illuminate\Database\Seeder;

class IngredientTableSeeder extends Seeder
{
    public function run(): void
    {
        Ingredient::factory()
                    ->has(MenuItemIngredient::factory())
                    ->count(5)
                    ->create();
    }
}

