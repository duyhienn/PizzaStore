<?php

namespace Database\Factories;

use App\Models\Ingredient;
use App\Models\MenuItem;
use App\Models\MenuItemIngredient;
use Illuminate\Database\Eloquent\Factories\Factory;

class MenuItemIngredientFactory extends Factory
{
    protected $model = MenuItemIngredient::class;

    public function definition(): array
    {
        return [
            'menu_item_id' => MenuItem::factory(),
            'ingredient_id' => Ingredient::factory(),
            'price' => $this->faker->randomFloat(2, 1, 30),
        ];
    }
}

