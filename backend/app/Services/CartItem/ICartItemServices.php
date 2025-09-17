<?php

namespace App\Services\CartItem;
use App\Data\CartItemRequest;
use Illuminate\Support\Collection;

interface ICartItemServices
{
    public function addToCart(CartItemRequest $cartItemRequest, int $userId);
    public function getCartItems($userId): Collection;
    public function updateQuantityCartItem(CartItemRequest $cartItemRequest, int $userId);
    public function updateCartItem(CartItemRequest $cartItemRequest, int $userId);
    public function deleteCartItem(int $id, int $userId);
}
