<?php

namespace App\Http\Controllers;

use App\Data\IngredientUpdateRequest;
use App\Exception\UnprocessableCustomEntityException;
use App\Models\Category;
use App\Models\Ingredient;
use App\Models\Size;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;
class CategoryController extends BaseController
{
    private readonly string $backendUrl;
    public function __construct()
    {
        $this->backendUrl = env('BACKEND_URL');
    }

    public function addCategory(Request $request)
    {
        $category = Category::create($request->all());
        return $this->sendResponse($category, 'Category added successfully', 201);
    }

    public function getCategoryById($id)
    {
        $category = Category::with('menuItems')->find($id);
        return $this->sendResponse($category, 'Category fetched successfully', 200);
    }

    public function getCategories()
    {
        $categories = Category::orderBy('created_at', 'desc')->get(); // Sắp xếp theo ngày tạo, giảm dần
        return $this->sendResponse($categories, 'Categories fetched successfully', 200);
    }


    public function updateCategory(Request $request, $id)
    {
        $category = Category::findOrFail($id);
        $category->update($request->all());
        return $this->sendResponse($category, 'Category updated successfully', 200);
    }

    public function deleteCategory($id)
    {
        $category = Category::with('menuItems')->findOrFail($id);

        foreach ($category->menuItems as $menuItem) {
            if($menuItem->is_active){
                throw new UnprocessableCustomEntityException('Due to its active menu items, the category cannot be removed.');
            }
        }

        $category->delete();
        $category->menuItems()->delete();
        return $this->sendResponse([], 'Category deleted successfully', 200);
    }

    public function getSizes()
    {
        $sizes = Size::all();
        return $this->sendResponse($sizes, 'Sizes fetched successfully', 200);
    }

    public function getSizeById($id)
    {
        $size = Size::findOrFail($id);
        return $this->sendResponse($size, 'Size fetched successfully', 200);
    }

    public function addSize(Request $request)
    {
        $size = Size::create($request->all());
        return $this->sendResponse($size, 'Size added successfully', 201);
    }

    public function updateSize(Request $request, $id)
    {
        $size = Size::findOrFail($id);
        $size->update($request->all());
        return $this->sendResponse($size, 'Size updated successfully', 200);
    }

    public function deleteSize($id)
    {
        $size = Size::findOrFail($id);
        $size->delete();
        return $this->sendResponse([], 'Size deleted successfully', 200);
    }

    public function getIngredients()
    {
        $ingredients = Ingredient::all();
        return $this->sendResponse($ingredients, 'Ingredients fetched successfully', 200);
    }

    public function getIngredientById($id)
    {
        $ingredient = Ingredient::findOrFail($id);
        return $this->sendResponse($ingredient, 'Ingredient fetched successfully', 200);
    }

    public function addIngredient(IngredientUpdateRequest $ingredientRequest)
    {
        $fileName = Str::slug($ingredientRequest->name) . '-' . time() . '.' . $ingredientRequest->image->getClientOriginalExtension();
        $imagePath = $ingredientRequest->image->storeAs('images/ingredients', $fileName, 'public');

        $ingredient = Ingredient::create([
            ...$ingredientRequest->all(),
            'image' => $this->backendUrl . Storage::url($imagePath),
        ]);
        return $this->sendResponse($ingredient, 'Ingredient added successfully', 201);
    }

    public function updateIngredient($id, IngredientUpdateRequest $ingredientRequest)
    {
        $ingredient = Ingredient::findOrFail($id);
        $updateData = $ingredientRequest->except('image')->toArray();

        if ($ingredientRequest->image !== null) {
            $oldImagePath = str_replace("{$this->backendUrl}/storage/" , '', $ingredient->image);
            if(Storage::disk('public')->exists($oldImagePath)){
                Storage::disk('public')->delete($oldImagePath);
            }
            $fileName = Str::slug($ingredientRequest->name) . '-' . time() . '.' . $ingredientRequest->image->getClientOriginalExtension();
            $imagePath = $ingredientRequest->image->storeAs('images/ingredients', $fileName, 'public');
            $updateData['image'] = $this->backendUrl . Storage::url($imagePath);
        }

        $ingredient->update($updateData);
        return $this->sendResponse($ingredient, 'Ingredient updated successfully', 200);
    }

    public function deleteIngredient($id)
    {
        $ingredient = Ingredient::findOrFail($id);
        $ingredient->delete();
        return $this->sendResponse([], 'Ingredient deleted successfully', 200);
    }

}
