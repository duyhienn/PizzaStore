<?php

namespace App\Services\MenuItem;
use App\Data\MenuItemRequest;
use App\Data\MenuItemUpdateRequest;
use App\Exception\NotFoundException;
use App\Exception\UnprocessableCustomEntityException;
use App\Models\MenuItem;
use App\Services\ServiceUtils;
use Illuminate\Contracts\Database\Eloquent\Builder;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Http\Request;

class MenuItemServices implements IMenuItemServices
{
    private readonly string $backendUrl;
    public function __construct()
    {
        $this->backendUrl = env('BACKEND_URL');
    }

    public function addMenuItem(MenuItemRequest $menuItemRequest): MenuItem
    {
        $fileName = Str::slug($menuItemRequest->name) . '-' . time() . '.' . $menuItemRequest->image->getClientOriginalExtension();
        $imagePath = $menuItemRequest->image->storeAs('images/menu-items', $fileName, 'public');

        $menuItem = MenuItem::create([
            ...$menuItemRequest->all(),
            'price' => $menuItemRequest->price ?? 0,
            'image' => $this->backendUrl . Storage::url($imagePath),
        ]);

        return $menuItem;
    }

    public function updateMenuItem(MenuItemUpdateRequest $menuItemRequest, $id)
    {
        $menuItem = MenuItem::findOrFail($id);
        $updateData = $menuItemRequest->except('image')->toArray();

        // Xử lý cập nhật ảnh nếu có
        if ($menuItemRequest->image !== null) {
            // Xóa ảnh cũ
            $oldImagePath = ServiceUtils::getPathFilePublicDisk("{$this->backendUrl}/storage/", '', $menuItem->image);
            if(Storage::disk('public')->exists($oldImagePath)){
                Storage::disk('public')->delete($oldImagePath);
            }

            // Tạo tên file cho ảnh mới
            $fileName = Str::slug($updateData['name']) . '-' . time() . '.' . $menuItemRequest->image->getClientOriginalExtension();
            $imagePath = $menuItemRequest->image->storeAs('images/menu-items', $fileName, 'public');

            // Thêm đường dẫn ảnh mới vào dữ liệu cập nhật
            $updateData['image'] = $this->backendUrl . Storage::url($imagePath);
        }
        // Cập nhật menu item
        $menuItem->update($updateData);


        // Load relationships để trả về data đầy đủ
        return $menuItem->load(['menuItemSize', 'menuItemSize.size']);
    }

    public function updateMenuItemStatus(Request $menuItemStatusRequest, $id)
    {
        $menuItem = MenuItem::findOrFail($id);
        $menuItem->update(['is_active' => $menuItemStatusRequest->status]);
        return $menuItem;
    }

    public function getMenuItemById($id): MenuItem {
        // $menu = MenuItem::with(['menuItemSize' => function (Builder $query) {
        //     $query->select('id', 'menu_item_id', 'size_id');
        // }, 'menuItemSize.size' => function (Builder $query) {
        //     $query->select('id', 'name');
        // }])->findOrFail($id);

        $menu = MenuItem::with(['menuItemSize','menuItemSize.size', 'menuItemIngredient', 'menuItemIngredient.ingredient', 'category'])
                        ->find($id);
        if(!$menu){
            throw new NotFoundException('Menu item not found');
        }

        return $menu;
    }

    public function getMenuItems(): Collection
    {
        // $menuItems = MenuItem::with(['menuItemSize' => function (Builder $query) {
        //     $query->select('id', 'menu_item_id', 'size_id');
        // }, 'menuItemSize.size' => function (Builder $query) {
        //     $query->select('id', 'name');
        // }])->get();
        $menuItems = MenuItem::with(['menuItemSize','menuItemSize.size', 'menuItemIngredient', 'menuItemIngredient.ingredient', 'category'])
                            ->orderBy('created_at', 'desc')
                            ->get();

        return $menuItems;
    }

    public function deleteMenuItem($id)
    {
        $menuItem = MenuItem::findOrFail($id);
        $oldImagePath = str_replace("{$this->backendUrl}/storage/", '', $menuItem->image);
        if (Storage::disk('public')->exists($oldImagePath)) {
            Storage::disk('public')->delete($oldImagePath);
        }

        $menuItem->delete();
        $menuItem->menuItemSize()->delete();
        $menuItem->menuItemIngredient()->delete();
    }

    public function addMenuItemSize(Request $menuItemSizeRequest, $id)
    {
        $menuItem = MenuItem::findOrFail($id);
        $existingSizes = $menuItem->menuItemSize()->with('size')->get();
        $existingSizesArray = $existingSizes->toArray();
        $sizesRequest = $menuItemSizeRequest->sizes;
        if ($sizesRequest) {

            usort($sizesRequest, function($a, $b) {
                $order = ['Small', 'Medium', 'Large']; // Thứ tự mong muốn: Small < Medium < Large
                return array_search($a['name'], $order) <=> array_search($b['name'], $order);
            });

            // Kiểm tra giá của các sizes
            for ($i = 0; $i < count($sizesRequest) - 1; $i++) {
                $currentSize = $sizesRequest[$i];
                $nextSize = $sizesRequest[$i + 1];

                if ($currentSize['price'] > $nextSize['price']) {
                    throw new UnprocessableCustomEntityException("{$currentSize['name']}'s price cannot be greater than {$nextSize['name']}");
                }
            }

            usort($existingSizesArray, function($a, $b) {
                $order = ['Small', 'Medium', 'Large']; // Thứ tự mong muốn: Small < Medium < Large
                return array_search($a['size']['name'], $order) <=> array_search($b['size']['name'], $order);
            });


            for ($i = 0; $i < count($sizesRequest); $i++) {
                $currentSize = $sizesRequest[$i];

                if($currentSize['name'] === 'Small'){
                    $mediumSize = $this->findSizeInDatabase('Medium', $existingSizesArray);
                    if ($mediumSize && $currentSize['price'] >= $mediumSize['price']) {
                        throw new UnprocessableCustomEntityException(
                            "Price of Small should be less than Medium. Current price: {$currentSize['price']}, Medium price: {$mediumSize['price']}"
                        );
                    }
                }
                elseif ($currentSize['name'] === 'Medium') {
                    // Tìm size Large trong cơ sở dữ liệu và kiểm tra giá
                    $largeSize = $this->findSizeInDatabase('Large', $existingSizesArray);
                    if ($largeSize && $currentSize['price'] >= $largeSize['price']) {
                        throw new UnprocessableCustomEntityException(
                            "Price of Medium should be less than Large. Current price: {$currentSize['price']}, Large price: {$largeSize['price']}"
                        );
                    }
                }
                elseif ($currentSize['name'] === 'Large') {
                    // Tìm size Medium và Small trong cơ sở dữ liệu và kiểm tra giá
                    $mediumSize = $this->findSizeInDatabase('Medium', $existingSizesArray);
                    $smallSize = $this->findSizeInDatabase('Small', $existingSizesArray);

                    // Kiểm tra nếu giá của Large phải lớn hơn Medium và Small
                    if (($mediumSize && $currentSize['price'] <= $mediumSize['price']) ||
                        ($smallSize && $currentSize['price'] <= $smallSize['price'])) {
                        throw new UnprocessableCustomEntityException(
                            "Price of Large should be greater than both Small and Medium."
                        );
                    }
                }
            }

            foreach ($sizesRequest as $size) {

                if($menuItem->menuItemSize()->where('size_id', $size['size_id'])->exists()){
                    throw new UnprocessableCustomEntityException('This size already exists in this menu item');
                }

                if($size['price'] < $menuItem->price){
                    throw new UnprocessableCustomEntityException("Price must be greater than base price ({$menuItem->price}) ");
                }

                $menuItem->menuItemSize()->create([
                    'size_id' => $size['size_id'],
                    'price' => $size['price']
                ]);
            }
        }

        return $menuItem->load(['menuItemSize', 'menuItemSize.size','menuItemIngredient', 'menuItemIngredient.ingredient']);
    }

    private function findSizeInDatabase($sizeName, $existingSizesArray)
    {
        foreach ($existingSizesArray as $existingSize) {
            if ($existingSize['size']['name'] === $sizeName) {
                return $existingSize;
            }
        }
        return null; // Trả về null nếu không tìm thấy
    }

    public function updateMenuItemSize(Request $menuItemSizeRequest, $id, $idMenuItemSize) {
        $menuItem = MenuItem::findOrFail($id);
        $menuItem->menuItemSize()->where('id', $idMenuItemSize)->update([
            'price' => $menuItemSizeRequest->price
        ]);

        return $menuItem->load(['menuItemSize', 'menuItemSize.size','menuItemIngredient', 'menuItemIngredient.ingredient']);
    }

    public function deleteMenuItemSize($id, $idMenuItemSize)
    {
        $menuItem = MenuItem::findOrFail($id);
        $menuItem->menuItemSize()->where('id', $idMenuItemSize)->delete();
    }

    public function addMenuItemIngredient(Request $menuItemIngredientRequest, $id)
    {
        $menuItem = MenuItem::findOrFail($id);

        if ($menuItemIngredientRequest->ingredients) {
            foreach ($menuItemIngredientRequest->ingredients as $ingredient) {
                if($menuItem->menuItemIngredient()->where('ingredient_id', $ingredient['ingredient_id'])->exists()){
                    throw new UnprocessableCustomEntityException('Menu item ingredient already exists');
                }

                $menuItem->menuItemIngredient()->create([
                    'ingredient_id' => $ingredient['ingredient_id'],
                    'price' => $ingredient['price']
                ]);
            }
        }

        return $menuItem->load(['menuItemSize', 'menuItemSize.size','menuItemIngredient', 'menuItemIngredient.ingredient']);
    }

    public function updateMenuItemIngredient(Request $menuItemIngredientRequest, $id, $ingredientMenuItemId) {
        $menuItem = MenuItem::findOrFail($id);
        $menuItem->menuItemIngredient()->where('id', $ingredientMenuItemId)->update([
            'price' => $menuItemIngredientRequest->price
        ]);

        return $menuItem->load(['menuItemSize', 'menuItemSize.size','menuItemIngredient', 'menuItemIngredient.ingredient']);
    }

    public function deleteMenuItemIngredient($id, $ingredientId)
    {
        $menuItem = MenuItem::findOrFail($id);
        $menuItem->menuItemIngredient()->where('id', $ingredientId)->delete();
    }


}
