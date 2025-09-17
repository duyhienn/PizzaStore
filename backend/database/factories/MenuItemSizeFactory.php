<?php

namespace Database\Factories;

use App\Models\MenuItem;
use App\Models\MenuItemSize;
use App\Models\Size;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\MenuItemSize>
 */
class MenuItemSizeFactory extends Factory
{
    protected $model = MenuItemSize::class;
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'menu_item_id' => MenuItem::factory(),
            'size_id' => Size::factory(),
            'price' => $this->faker->randomFloat(2, 1, 30),
        ];
    }
}
