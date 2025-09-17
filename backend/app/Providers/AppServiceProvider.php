<?php

namespace App\Providers;

use App\Services\CartItem\CartItemServices;
use App\Services\CartItem\ICartItemServices;
use App\Services\MenuItem\IMenuItemServices;
use App\Services\MenuItem\MenuItemServices;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        // $directory = app_path('Services');

        // foreach (glob($directory . '/*.php') as $file) {
        //     $class = 'App\\Services\\' . basename($file, '.php');
        //     if (is_subclass_of($class, 'App\\Contracts\\ServiceInterface')) {
        //         $interface = 'App\\Contracts\\' . basename($file, 'Services.php') . 'Interface';
        //         $this->app->bind($interface, $class);
        //     }
        // }
        $this->app->bind(IMenuItemServices::class, MenuItemServices::class);
        $this->app->bind(ICartItemServices::class, CartItemServices::class);
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        //
    }
}
