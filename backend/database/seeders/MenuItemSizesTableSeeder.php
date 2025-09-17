<?php

namespace Database\Seeders;

use App\Models\MenuItem;
use App\Models\MenuItemSize;
use App\Models\Size;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class MenuItemSizesTableSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        MenuItemSize::factory()
            ->for(MenuItem::factory())
            ->for(Size::factory())
            ->create();
    }
}
