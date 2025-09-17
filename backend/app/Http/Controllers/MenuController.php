<?php

namespace App\Http\Controllers;

use App\Data\MenuItemRequest;
use App\Data\MenuItemUpdateRequest;
use App\Services\MenuItem\IMenuItemServices;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Http\Request;

class MenuController extends BaseController implements HasMiddleware
{
    public static function middleware(): array{return [new Middleware('jwt_auth', ['except' => ['getMenuItemById', 'getMenuItems']])];}
    public function __construct(private IMenuItemServices $menuItemServices){}
    public function getMenuItemById($id)
    {

        $menu = $this->menuItemServices->getMenuItemById($id);
        return $this->sendResponse($menu, 'Menu item found', 200);
    }

    public function getMenuItems()
    {
        $menuItems = $this->menuItemServices->getMenuItems();
        return $this->sendResponse($menuItems, 'Menu items found', 200);
    }

    public function addMenuItem(MenuItemRequest $menuItemRequest)
    {
        $menuItem = $this->menuItemServices->addMenuItem($menuItemRequest);
        return $this->sendResponse($menuItem, 'Menu item added', 201);
    }

    public function updateMenuItem($id, MenuItemUpdateRequest $menuItemRequest)
    {
        $menuItem = $this->menuItemServices->updateMenuItem($menuItemRequest, $id);
        return $this->sendResponse($menuItem, 'Menu item updated', 200);
    }

    public function updateMenuItemStatus($id, Request $menuItemStatusRequest)
    {
        $menuItem = $this->menuItemServices->updateMenuItemStatus($menuItemStatusRequest, $id);
        return $this->sendResponse($menuItem, 'Menu item status updated', 200);
    }

    public function deleteMenuItem($id)
    {
        $this->menuItemServices->deleteMenuItem($id);
        return $this->sendResponse(null, 'Menu item deleted', 200);
    }

    public function addMenuItemSize($id, Request $menuItemSizeRequest)
    {
        $menuItemSize = $this->menuItemServices->addMenuItemSize($menuItemSizeRequest, $id);
        return $this->sendResponse($menuItemSize, 'Menu item size added', 201);
    }

    public function updateMenuItemSize($id, $idMenuItemSize, Request $menuItemSizeRequest)
    {
        $menuItemSize = $this->menuItemServices->updateMenuItemSize($menuItemSizeRequest, $id, $idMenuItemSize);
        return $this->sendResponse($menuItemSize, 'Menu item size updated', 200);
    }

    public function deleteMenuItemSize($id, $idMenuItemSize)
    {
        $this->menuItemServices->deleteMenuItemSize($id, $idMenuItemSize);
        return $this->sendResponse(null, 'Menu item size deleted', 200);
    }

    public function addMenuItemIngredient($id, Request $menuItemIngredientRequest)
    {
        $menuItemIngredient = $this->menuItemServices->addMenuItemIngredient($menuItemIngredientRequest, $id);
        return $this->sendResponse($menuItemIngredient, 'Menu item ingredient added', 201);
    }

    public function updateMenuItemIngredient($id, $ingredientMenuItemId, Request $menuItemIngredientRequest)
    {
        $menuItemIngredient = $this->menuItemServices->updateMenuItemIngredient($menuItemIngredientRequest, $id, $ingredientMenuItemId);
        return $this->sendResponse($menuItemIngredient, 'Menu item ingredient updated', 200);
    }

    public function deleteMenuItemIngredient($id, $ingredientMenuItemId)
    {
        $this->menuItemServices->deleteMenuItemIngredient($id, $ingredientMenuItemId);
        return $this->sendResponse(null, 'Menu item ingredient deleted', 200);
    }
}
