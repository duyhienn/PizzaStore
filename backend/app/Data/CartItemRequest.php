<?php

namespace App\Data;

use Spatie\LaravelData\Data;

class CartItemRequest extends Data
{
    public function __construct(
      public ?int $id,
      public int $menu_item_id,
      public ?int $size_id,
      public ?int $quantity,
      public ?array $ingredients,
    ) {}
}
