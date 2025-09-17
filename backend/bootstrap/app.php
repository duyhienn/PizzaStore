<?php

use App\Exception\NotFoundException;
use App\Exception\UnauthorizedException;
use App\Exception\UnprocessableCustomEntityException;
use App\Exception\UnprocessableEntityException;
use App\Http\Middleware\RequestLogger;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Request;
use Tymon\JWTAuth\Exceptions\JWTException;
use Tymon\JWTAuth\Exceptions\TokenExpiredException;
use Tymon\JWTAuth\Exceptions\TokenInvalidException;
use App\Http\Middleware\JwtMiddleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware) {
        $middleware->alias([
            'jwt_auth' => JwtMiddleware::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions) {
        $exceptions->render(function (TokenInvalidException $e, Request $request) {

            return response()->json([
                'message' => 'Token invalid',
                'statusCode' => 401,
            ], 401);
        });

        $exceptions->render(function (TokenExpiredException $e, Request $request) {

            return response()->json([
                'message' => 'Token expired',
                'statusCode' => 401,
            ], 401);
        });

        $exceptions->render(function (JWTException $e, Request $request) {

            return response()->json([
                'message' => $e->getMessage(),
                'statusCode' => 401,
            ], 401);
        });

        // Xử lý lỗi Not Found (404)
        $exceptions->render(function (NotFoundException $e, Request $request) {
            if ($request->is('api/*')) {
                return response()->json([
                    'message' => $e->getMessage(),
                    'statusCode' => 404,
                ], 404);
            }

        });

        // Xử lý lỗi Unprocessable Entity (422)
        $exceptions->render(function (UnprocessableCustomEntityException $e, Request $request) {
            if ($request->is('api/*')) {
                return response()->json([
                    'message' => $e->getMessage(),
                    'statusCode' => 422,
                ], 422);
            }
        });
    })->create();
