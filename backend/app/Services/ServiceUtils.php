<?php

namespace App\Services;
use Illuminate\Database\Eloquent\Collection;
class ServiceUtils{

    public static function getSizeNameBySizeId($menuItem, ?int $sizeId): string
    {
        if ($menuItem->menuItemSize->isEmpty() || $sizeId === null) {
            return '';
        }
        $menuItemSize = $menuItem->menuItemSize->firstWhere('size_id', $sizeId);
        return $menuItemSize ? $menuItemSize->size->name : '';
    }

    public static function getPriceBySizeIdOrBasePrice($menuItem, ?int $sizeId): float
    {
        foreach ($menuItem->menuItemSize ?? [] as $size) {
            if ($size->size_id !== null && $size->size_id === $sizeId) {
                return $size->price;
            }
        }
        return $menuItem->price ?? 0;
    }


    public static function getPriceByIngredients(array $ingredients): float
    {
        if (count($ingredients) === 0) {
            return 0;
        }
        return collect($ingredients)->reduce(function ($acc, $ingredient) {
            return $acc + $ingredient['price'];
        }, 0);
    }

    public static function getPriceByEachCartItem($cartItem): float
    {
        return self::getPriceBySizeIdOrBasePrice($cartItem->menuItem, $cartItem->size_id)
               + self::getPriceByIngredients($cartItem->ingredients);
    }

    public static function getPathFilePublicDisk($excludePath, $replacePath, $includePath): string
    {
        return str_replace($excludePath, $replacePath, $includePath);
    }
}
