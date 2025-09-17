<?php

namespace App\Http\Controllers;

use App\Data\CartItemRequest;
use App\Exception\NotFoundException;
use App\Exception\UnprocessableEntityException;
use App\Services\CartItem\ICartItemServices;
use Auth;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Tymon\JWTAuth\Exceptions\JWTException;

class CartItemController extends BaseController implements HasMiddleware
{
    public static function middleware(): array{return [new Middleware('jwt_auth')];}
    public function __construct(private ICartItemServices $cartItemServices){}

    public function addToCart(CartItemRequest $cartItemRequest)
    {
        $user = auth('api')->user();
        $cartItem = $this->cartItemServices->addToCart($cartItemRequest, $user->id);
        return $this->sendResponse($cartItem, 'Cart item added', 200);
    }

    public function getCartItems()
    {
        $user = auth('api')->user();
        $cartItems = $this->cartItemServices->getCartItems($user->id);
        return $this->sendResponse($cartItems, 'Cart items fetched', 200);
    }

    public function updateCartItem(CartItemRequest $cartItemRequest)
    {
        $user = auth('api')->user();
        $cartItem = $this->cartItemServices->updateCartItem($cartItemRequest, $user->id);
        return $this->sendResponse($cartItem, 'Cart item updated', 200);
    }

    public function updateQuantityCartItem(CartItemRequest $cartItemRequest)
    {
        $user = auth('api')->user();
        $cartItem = $this->cartItemServices->updateQuantityCartItem($cartItemRequest, $user->id);
        return $this->sendResponse($cartItem, 'Cart item updated', 200);
    }

    public function deleteCartItem($id)
    {
        $user = auth('api')->user();
        $this->cartItemServices->deleteCartItem($id, $user->id);
        return $this->sendResponse(null, 'Cart item deleted', 200);
    }
}
