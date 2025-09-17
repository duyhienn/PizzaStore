<?php

namespace App\Http\Controllers;

use App\Enum\OrderStatus;
use Illuminate\Http\Request;

use App\Models\CartItem;
use App\Models\Order;
use App\Models\OrderItem;
use App\Services\ServiceUtils;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Str;
use Illuminate\Http\File;
use Illuminate\Support\Facades\Storage;
class OrderController extends BaseController implements HasMiddleware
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

    public function getAdminOrders(Request $request){
        $orders = Order::with('orderItems')->get();
        return $this->sendResponse($orders, 'Orders fetched successfully', 200);
    }

    public function updateOrderStatus(Request $request, $id)
    {
        $order = Order::find($id);
        if (!$order) {
            return $this->sendResponse([], 'Order not found', 404);
        }

        $currentStatus = $order->order_status;
        $newStatus = $request->order_status;

        try {
            $newStatusEnum = OrderStatus::from($newStatus);
        } catch (\UnexpectedValueException $e) {
            return $this->sendResponse([], 'Invalid order status', 400);
        }

        $newStatus = $newStatusEnum->value;

        $invalidTransitions = [
            // 'pending' => ['confirmed'],  // Không thể quay lại Pending từ Confirmed
            'confirmed' => ['pending'],  // Không thể quay lại Confirmed từ Pending
            'shipping' => ['confirmed', 'pending'], // Không thể quay lại Shipping từ Confirmed hoặc Pending
            'completed' => ['pending', 'confirmed', 'shipping', 'cancelled'],  // Không thể quay lại Completed từ bất kỳ trạng thái nào
            'cancelled' => ['pending', 'confirmed', 'shipping', 'completed'],  // Không thể quay lại Canceled từ bất kỳ trạng thái nào
        ];

        if (in_array($currentStatus, array_keys($invalidTransitions))) {
            if (in_array($newStatus, $invalidTransitions[$currentStatus])) {
                return $this->sendError("Cannot change status from $currentStatus to $newStatus.", [], 422);
            }
        }

        // Cập nhật trạng thái nếu hợp lệ
        $order->order_status = $newStatusEnum;
        $order->save();

        return $this->sendResponse($order, 'Order status updated successfully', 200);
    }

    public function markAsReceived(Request $request, $id){
        $order = Order::find($id);
        $order->order_status = OrderStatus::Completed;
        $order->save();
        return $this->sendResponse($order, 'Order marked as received', 200);
    }

    public function getOrders(Request $request){
        $user = auth('api')->user();
        $orders = Order::where('user_id', $user->id)
            ->with('orderItems')
            ->get();
        return $this->sendResponse($orders, 'Orders fetched successfully', 200);
    }

    public function getOrderById(Request $request, $id){
        $order = Order::find($id);
        $order->load('orderItems');
        return $this->sendResponse($order, 'Order fetched successfully', 200);
    }
}
