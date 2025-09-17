<?php

namespace App\Services\MenuItem;

use App\Data\MenuItemRequest;
use App\Data\MenuItemUpdateRequest;
use App\Models\MenuItem;
use Illuminate\Support\Collection;
use Illuminate\Http\Request;

interface IMenuItemServices
{
    public function addMenuItem(MenuItemRequest $menuItemRequest);
    public function getMenuItemById($id): MenuItem;
    public function getMenuItems(): Collection;
    public function updateMenuItem(MenuItemUpdateRequest $menuItemRequest, $id);
    public function updateMenuItemStatus(Request $menuItemStatusRequest, $id);
    public function deleteMenuItem($id);
    public function addMenuItemSize(Request $menuItemSizeRequest, $id);
    public function deleteMenuItemSize($id, $sizeId);
    public function updateMenuItemSize(Request $menuItemSizeRequest, $id, $sizeId);
    public function addMenuItemIngredient(Request $menuItemIngredientRequest, $id);
    public function updateMenuItemIngredient(Request $menuItemIngredientRequest, $id, $ingredientMenuItemId);
    public function deleteMenuItemIngredient($id, $ingredientMenuItemId);
}
