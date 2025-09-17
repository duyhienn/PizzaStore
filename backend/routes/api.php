<?php

use App\Http\Controllers\CartItemController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\PostController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\GoogleController;
use App\Http\Controllers\MenuController;

Route::apiResource('posts', PostController::class);

//auth routes
Route::group(['prefix' => 'auth'], function () {
    Route::post('/login', [AuthController::class, 'login']);
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::post('/refresh', [AuthController::class, 'refresh']);
    Route::get('/profile', [AuthController::class, 'profile']);
    Route::post('/change-pass', [AuthController::class, 'changePassWord']);
});

//cartItem routes
Route::group([], function () {
    Route::get('/cart-items', [CartItemController::class, 'getCartItems']);
    Route::post('/cart-items', [CartItemController::class, 'addToCart']);
    Route::put('/cart-items', [CartItemController::class, 'updateQuantityCartItem']);
    Route::put('/cart-items/full', [CartItemController::class, 'updateCartItem']);
    Route::delete('/cart-items/{id}', [CartItemController::class, 'deleteCartItem']);
});

//menuItem routes
Route::group([], function () {
    Route::post('/menus', [MenuController::class, 'addMenuItem']);
    Route::get('/menus/{id}', [MenuController::class, 'getMenuItemById']);
    Route::get('/menus', [MenuController::class, 'getMenuItems']);
    Route::put('/menus/{id}', [MenuController::class, 'updateMenuItem']);
    Route::put('/menus/{id}/status', [MenuController::class, 'updateMenuItemStatus']);
    Route::delete('/menus/{id}', [MenuController::class, 'deleteMenuItem']);
    // menu item size
    Route::post('/menus/{id}/sizes', [MenuController::class, 'addMenuItemSize']);
    Route::put('/menus/{id}/sizes/{idMenuItemSize}', [MenuController::class, 'updateMenuItemSize']);
    Route::delete('/menus/{id}/sizes/{idMenuItemSize}', [MenuController::class, 'deleteMenuItemSize']);

    Route::post('/menus/{id}/ingredients', [MenuController::class, 'addMenuItemIngredient']);
    Route::put('/menus/{id}/ingredients/{ingredientMenuItemId}', [MenuController::class, 'updateMenuItemIngredient']);
    Route::delete('/menus/{id}/ingredients/{ingredientMenuItemId}', [MenuController::class, 'deleteMenuItemIngredient']);
});

//category routes
Route::group([], function () {
    Route::get('/categories', [CategoryController::class, 'getCategories']);
    Route::get('/categories/{id}', [CategoryController::class, 'getCategoryById']);
    Route::post('/categories', [CategoryController::class, 'addCategory']);
    Route::put('/categories/{id}', [CategoryController::class, 'updateCategory']);
    Route::delete('/categories/{id}', [CategoryController::class, 'deleteCategory']);

    // size routes
    Route::get('/sizes', [CategoryController::class, 'getSizes']);
    Route::get('/sizes/{id}', [CategoryController::class, 'getSizeById']);
    Route::post('/sizes', [CategoryController::class, 'addSize']);
    Route::put('/sizes/{id}', [CategoryController::class, 'updateSize']);
    Route::delete('/sizes/{id}', [CategoryController::class, 'deleteSize']);

    // ingredient routes
    Route::get('/ingredients', [CategoryController::class, 'getIngredients']);
    Route::get('/ingredients/{id}', [CategoryController::class, 'getIngredientById']);
    Route::post('/ingredients', [CategoryController::class, 'addIngredient']);
    Route::put('/ingredients/{id}', [CategoryController::class, 'updateIngredient']);
    Route::delete('/ingredients/{id}', [CategoryController::class, 'deleteIngredient']);
});

//payment routes
Route::group([], function () {
    Route::post('/stripe/checkout', [PaymentController::class,'createStripeCheckoutSession']);
    Route::post('/stripe/checkout/status', [PaymentController::class,'statusStripeForForm']);
    Route::post('/checkout/cod', [PaymentController::class,'createOrderCod']);
});

//order routes
Route::group([], function () {
    Route::get('/orders', [OrderController::class, 'getOrders']);
    Route::get('/orders/{id}', [OrderController::class, 'getOrderById']);
    Route::get('/admin/orders', [OrderController::class, 'getAdminOrders']);
    Route::put('/admin/orders/{id}', [OrderController::class, 'updateOrderStatus']);
    Route::put('/user/orders/{id}/mark-as-received', [OrderController::class, 'markAsReceived']);
});

Route::get('auth/google/url', [GoogleController::class, 'getGoogleLoginUrl']);
Route::get('auth/callback/google', [GoogleController::class, 'handleGoogleCallback']);
