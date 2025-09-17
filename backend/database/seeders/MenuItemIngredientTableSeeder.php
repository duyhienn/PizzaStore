<?php

namespace Database\Seeders;

use App\Models\Ingredient;
use App\Models\MenuItem;
use App\Models\MenuItemIngredient;
use Illuminate\Database\Seeder;

class MenuItemIngredientTableSeeder extends Seeder
{
    public function run(): void
    {
        MenuItemIngredient::factory()
        ->for(MenuItem::factory())
        ->for(Ingredient::factory())
        ->create();
    }
}
