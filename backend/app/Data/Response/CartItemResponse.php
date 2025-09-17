<?php

namespace App\Data\Response;

use Carbon\CarbonImmutable;
use Spatie\LaravelData\Data;

class CartItemResponse extends Data
{
    public function __construct(
      public int $id,
      public int $user_id,
      public int $menu_item_id,
      public int $quantity,
      public CarbonImmutable $created_at,
      public CarbonImmutable $updated_at
    ) {}
}
