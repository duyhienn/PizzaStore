<?php

namespace App\Http\Controllers;

use App\Models\CartItem;
use App\Models\Order;
use App\Models\OrderItem;
use App\Services\ServiceUtils;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Str;
use Illuminate\Http\File;
use Illuminate\Support\Facades\Storage;
use Stripe\StripeClient;
class PaymentController extends BaseController implements HasMiddleware
{
    public static function middleware(): array{return [new Middleware('jwt_auth')];}
    private readonly string $stripeSK;
    private readonly string $CLIENT_DOMAIN;
    private readonly string $backendUrl;
    public function __construct()
    {
        $this->stripeSK = env('STRIPE_SECRET_KEY');
        $this->CLIENT_DOMAIN = 'http://localhost:3000';
        $this->backendUrl = env('BACKEND_URL');
    }

    public function createStripeCheckoutSession(Request $request){
        $user = auth('api')->user();
        $stripe = new StripeClient($this->stripeSK);

        $cart = CartItem::where('user_id', $user->id)
                        ->with(['menuItem.menuItemSize.size', 'menuItem.menuItemIngredient.ingredient'])
                        ->get();
        $lineItems = $cart->map(function ($item) {
            return [
                'price_data' => [
                    'currency' => 'usd',
                    'product_data' => [
                        'name' => $item->menuItem->name,
                        'images' => [$item->menuItem->image],
                    ],
                    'unit_amount' => round(ServiceUtils::getPriceByEachCartItem($item) * 100, 0),
                ],
                'quantity' => $item->quantity,
            ];
        })->toArray();

        try {
            $checkout_session = $stripe->checkout->sessions->create([
                'ui_mode' => 'embedded',
                'phone_number_collection' => ['enabled' => true],
                // 'billing_address_collection' => 'required',
                'shipping_address_collection' => ['allowed_countries' => ['VN', 'US', 'CN', 'JP', 'KR' ,'TH']],
                'payment_method_types' => ['card'],
                'mode' => 'payment',
                'line_items' => [$lineItems],
                'return_url' => "$this->CLIENT_DOMAIN/checkout/stripe/callback?session_id={CHECKOUT_SESSION_ID}",
                'custom_fields' => [
                    [
                        'key' => 'message',
                        'label' => [
                            'type' => 'custom',
                            'custom' => 'Message for Store',
                        ],
                        'type' => 'text',
                        'optional' => true,
                    ],
                ],
            ]);

            return $this->sendResponse(['clientSecret' => $checkout_session->client_secret], 'Create stripe checkout session', 200);
        } catch (\Error $e) {
            return $this->sendError($e->getMessage(), 500);
        }
    }

    public function statusStripeForForm(Request $request){
        $user = auth('api')->user();
        $stripe = new StripeClient($this->stripeSK);
        if(!$request->session_id){
            return $this->sendError('No session_id', [], 422);
        }

        $isPaidOrder = Order::where('stripe_session_id', $request->session_id)->first();
        if($isPaidOrder){
            $session = $stripe->checkout->sessions->retrieve($request->session_id);
            return $this->sendResponse([
                'session_object' => $session,
                'status' => $session->status,
                'order' => $isPaidOrder->load('orderItems'),
                'customer_email' => $session->customer_details->email
            ], 'Return payment status', 200);
        }


        $cart = CartItem::where('user_id', $user->id)
                        ->with(['menuItem.menuItemSize.size', 'menuItem.menuItemIngredient.ingredient'])
                        ->get();
        try {
            // Retrieve the checkout session
            $session = $stripe->checkout->sessions->retrieve($request->session_id);

            if($session->status === 'complete'){
                $order = Order::create([
                    'user_id' => $user->id,
                    'name' => $session->customer_details->name,
                    'phone' => $session->customer_details->phone,
                    'order_status' => 'pending',
                    'total_amount' => $session->amount_total / 100,
                    'shipping_address' => $session->shipping_details->address->line1,
                    'stripe_session_id' => $request->session_id,
                    'is_paid' => true,
                    // 'message' => $session->custom_fields[0]->text->value ?? null,
                ]);

                $orderItems = $cart->map(function($cartItem) use ($order) {
                    $fileName = $cartItem->menu_item_id
                    .'-'.Str::slug($cartItem->menuItem->name)
                    .'-'.time()
                    .'.'
                    .pathinfo($cartItem->menuItem->image, PATHINFO_EXTENSION);
                    $filePathFromCart = ServiceUtils::getPathFilePublicDisk("{$this->backendUrl}/storage/", '', $cartItem->menuItem->image);
                    $pathFile = Storage::disk('public')->putFileAs('images/order-items', new File(storage_path("app/public/{$filePathFromCart}")), $fileName);
                    $imageUrl = $this->backendUrl . Storage::url($pathFile);

                    $size = [
                        'size_id' => $cartItem->size_id,
                        'size_name' => ServiceUtils::getSizeNameBySizeId($cartItem->menuItem, $cartItem->size_id),
                        'price' => ServiceUtils::getPriceBySizeIdOrBasePrice($cartItem->menuItem, $cartItem->size_id),
                    ];


                    return [
                        'order_id' => $order->id,
                        'menu_item_id' => $cartItem->menu_item_id,
                        'size' =>  $cartItem->menuItem->menuItemSize->isEmpty() ? null : $size,
                        'ingredients' => $cartItem->ingredients,
                        'quantity' => $cartItem->quantity,
                        'price' => ServiceUtils::getPriceByEachCartItem($cartItem),
                        'image' => $imageUrl,
                    ];
                })->toArray();

                $order->orderItems()->createMany($orderItems);
                $order->load('orderItems');

                return $this->sendResponse([
                    'session_object' => $session,
                    'status' => $session->status,
                    'order' => $order,
                    'customer_email' => $session->customer_details->email
                ], 'Return payment status', 200);
            }
            // Return the response
        } catch (\Error $e) {
            return $this->sendError($e->getMessage(), [], 500);
        }
    }

    public function createOrderCod(Request $request){
        $user = auth('api')->user();

        $cart = CartItem::where('user_id', $user->id)
                        ->with(['menuItem.menuItemSize.size', 'menuItem.menuItemIngredient.ingredient'])
                        ->get();

        $order = Order::create([
            'user_id' => $user->id,
            'name' => $request->name,
            'phone' => $request->phone,
            'order_status' => 'pending',
            'total_amount' => $request->total_amount,
            'shipping_address' => $request->shipping_address,
            'stripe_session_id' => null,
            'is_paid' => true,
            // 'message' => $request->message ?? null,
        ]);

        $orderItems = $cart->map(function($cartItem) use ($order) {
            $fileName = $cartItem->menu_item_id
            .'-'.Str::slug($cartItem->menuItem->name)
            .'-'.time()
            .'.'
            .pathinfo($cartItem->menuItem->image, PATHINFO_EXTENSION);
            $filePathFromCart = ServiceUtils::getPathFilePublicDisk("{$this->backendUrl}/storage/", '', $cartItem->menuItem->image);
            $pathFile = Storage::disk('public')->putFileAs('images/order-items', new File(storage_path("app/public/{$filePathFromCart}")), $fileName);
            $imageUrl = $this->backendUrl . Storage::url($pathFile);

            $size = [
                'size_id' => $cartItem->size_id,
                'size_name' => ServiceUtils::getSizeNameBySizeId($cartItem->menuItem, $cartItem->size_id),
                'price' => ServiceUtils::getPriceBySizeIdOrBasePrice($cartItem->menuItem, $cartItem->size_id),
            ];


            return [
                'order_id' => $order->id,
                'menu_item_id' => $cartItem->menu_item_id,
                'size' =>  $cartItem->menuItem->menuItemSize->isEmpty() ? null : $size,
                'ingredients' => $cartItem->ingredients,
                'quantity' => $cartItem->quantity,
                'price' => ServiceUtils::getPriceByEachCartItem($cartItem),
                'image' => $imageUrl,
            ];
        })->toArray();

        $order->orderItems()->createMany($orderItems);
        $order->load('orderItems');

        return $this->sendResponse($order, 'Order created successfully', 200);
    }

}
