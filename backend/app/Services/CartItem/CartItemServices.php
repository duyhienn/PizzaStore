<?php

namespace App\Services\CartItem;
use App\Data\CartItemRequest;
use App\Data\Response\CartItemResponse;
use App\Exception\NotFoundException;
use App\Exception\UnprocessableCustomEntityException;
use App\Models\CartItem;
use App\Models\Ingredient;
use App\Models\MenuItem;
use Illuminate\Support\Collection;

class CartItemServices implements ICartItemServices
{

    public function addToCart(CartItemRequest $cartItemRequest, int $userId) {
        $menuItem = MenuItem::find($cartItemRequest->menu_item_id);
        if (!$menuItem) {
            throw new NotFoundException('Menu item not found');
        }

        if ($cartItemRequest->size_id) {
            $validSize = $menuItem->menuItemSize()
                ->where('size_id', $cartItemRequest->size_id)
                ->exists();

            if (!$validSize) {
                throw new NotFoundException('Invalid size for this menu item');
            }
        }

        if ($cartItemRequest->ingredients) {
            // check if ingredients are valid
            $ingredientIds = collect($cartItemRequest->ingredients)->map(function ($ingredient) {
                return $ingredient['ingredient_id'];
            })->toArray();
            $ingredients = Ingredient::whereIn('id', $ingredientIds)->get();
            if ($ingredients->count() !== count($ingredientIds)) {
                throw new NotFoundException('Invalid ingredients');
            }
        }

        // Find existing cart item with same menu item and size
        $cartItem = CartItem::where('user_id', $userId)
                            ->where('menu_item_id', $cartItemRequest->menu_item_id)
                            ->first();

        if (!$cartItem) {
            $cartItem = CartItem::create([
                'user_id' => $userId,
                'menu_item_id' => $cartItemRequest->menu_item_id,
                'size_id' => $cartItemRequest->size_id ?? null,
                'quantity' => $cartItemRequest->quantity,
                'ingredients' => $cartItemRequest->ingredients ?? null,
            ]);
        } else {
            $cartItem->quantity += $cartItemRequest->quantity;
            $cartItem->save();
        }

        return $cartItem->load(['menuItem', 'menuItem.menuItemSize', 'menuItem.menuItemSize.size',]);
    }

    public function updateCartItem(CartItemRequest $cartItemRequest, int $userId) {
        $menuItem = MenuItem::find($cartItemRequest->menu_item_id);
        if (!$menuItem) {
            throw new NotFoundException('Menu item not found');
        }

        if ($cartItemRequest->size_id) {
            $validSize = $menuItem->menuItemSize()
                ->where('size_id', $cartItemRequest->size_id)
                ->exists();

            if (!$validSize) {
                throw new UnprocessableCustomEntityException('Invalid size for this menu item');
            }
        }

        if ($cartItemRequest->ingredients) {
            // check if ingredients are valid
            $ingredientIds = collect($cartItemRequest->ingredients)->map(function ($ingredient) {
                return $ingredient['ingredient_id'];
            })->toArray();
            $ingredients = Ingredient::whereIn('id', $ingredientIds)->get();
            if ($ingredients->count() !== count($ingredientIds)) {
                throw new UnprocessableCustomEntityException('Invalid ingredients');
            }
        }

        $cartItem = CartItem::where('user_id', $userId)
                            ->where('menu_item_id', $cartItemRequest->menu_item_id)
                            ->first();

        if (!$cartItem) {
            throw new NotFoundException('Cart item not found');
        }

        $cartItem->size_id = $cartItemRequest->size_id ?? null;
        $cartItem->ingredients = $cartItemRequest->ingredients ?? null;
        $cartItem->save();
        return $cartItem->load(['menuItem', 'menuItem.menuItemSize', 'menuItem.menuItemSize.size',]);
    }


    public function getCartItems($userId): Collection {
        return CartItem::where('user_id', $userId)
            ->orderBy('updated_at', 'desc')
            ->get()
            ->load([
                'menuItem',
                'menuItem.menuItemSize.size',
                'menuItem.menuItemIngredient.ingredient',
                'menuItem.category'
            ]);
    }

    public function updateQuantityCartItem(CartItemRequest $cartItemRequest, int $userId) {
        $cartItem = CartItem::where('user_id', $userId)
                            ->where('menu_item_id', $cartItemRequest->menu_item_id)
                            ->first();
        if (!$cartItem) {
            throw new NotFoundException('Cart item not found');
        }
        $cartItem->quantity = $cartItemRequest->quantity;
        $cartItem->save();
        return $cartItem->load(['menuItem', 'menuItem.menuItemSize', 'menuItem.menuItemSize.size']);
    }

    public function deleteCartItem(int $id, int $userId) {
        $cartItem = CartItem::where('id', $id)
                           ->where('user_id', $userId)
                           ->first();

        if (!$cartItem) {
            throw new NotFoundException('Cart item not found');
        }
        $cartItem->delete();
    }
}
