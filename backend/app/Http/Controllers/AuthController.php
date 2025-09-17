<?php

namespace App\Http\Controllers;

use App\Exception\NotFoundException;
use App\Exception\UnprocessableEntityException;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Tymon\JWTAuth\Exceptions\JWTException;
use Tymon\JWTAuth\Facades\JWTAuth;

class AuthController extends BaseController implements HasMiddleware
{
    private const REFRESH_TOKEN_EXPIRATION_DAYS = 7;
    public static function middleware(): array
    {
        return [
            new Middleware('jwt_auth', except: ['login', 'register', 'refresh'])
        ];
    }

    public function register(Request $request)
    {
        $validatedData = $request->validate([
            'name' => 'nullable|string|between:2,100',
            'role' => 'nullable|string|in:user,admin',
            'email' => 'required|string|email|max:100|unique:users',
            'password' => 'required|string|confirmed|min:3',
        ]);

        $validatedData['name'] = $validatedData['name'] ?? explode('@', $validatedData['email'])[0];
        $validatedData['password'] = bcrypt($validatedData['password']);

        $user = User::create($validatedData);

        return $this->sendResponse($user, 'User successfully registered', 201);
    }

    public function login()
    {
        $credentials = request(['email', 'password']);

        if (!auth('api')->attempt($credentials)) {
            return $this->sendError('Invalid credentials', [], 401);
        }
        $user = auth('api')->user();

        $refreshToken = $this->createTokenOrRefreshToken($user, true);
        $token = $this->createTokenOrRefreshToken($user);
        return $this->respondWithToken($token, $refreshToken, $user);
    }

    public function profile()
    {
        try {
            $user = auth('api')->user();
            return $this->sendResponse($user, 'Get profile successfully', 200);
        } catch (JWTException $e) {
            return $this->sendError('Failed to get profile', [$e->getMessage()], 401);
        }
    }


    public function logout()
    {
        $token = JWTAuth::parseToken();
        $refreshToken = request()->refresh_token;
        if (!$refreshToken) {
            return $this->sendError('Refresh token is required', [], 401);
        }
        JWTAuth::invalidate($refreshToken);
        JWTAuth::invalidate($token);
        auth('api')->logout();
        return $this->sendResponse(null, 'User successfully signed out and token invalidated', 200);
    }

    public function refresh()
    {
        $oldAccessToken = JWTAuth::getToken();
        $refreshToken = request()->refresh_token;
        if (!$refreshToken) {
            return $this->sendError('Refresh token is required', [], 401);
        }

        try {
            JWTAuth::setToken($refreshToken);
            if (!JWTAuth::parseToken()->check()) {
                return $this->sendError('Invalid refresh token', [], 401);
            }

            $decoded = JWTAuth::getJWTProvider()->decode($refreshToken);
            $user = User::find($decoded['user_id']);
            if (!$user) {
                return $this->sendError('User not found', [], 404);
            }
            if (now()->timestamp > $decoded['exp']) {
                return $this->sendError('Refresh token expired', [], 401);
            }

            JWTAuth::setToken($oldAccessToken);
            JWTAuth::invalidate($oldAccessToken);

            $token = JWTAuth::fromUser($user);  // new access token
            $refreshToken = $this->createTokenOrRefreshToken($user, true); // new refresh token

            return $this->respondWithToken($token, $refreshToken);
        } catch (JWTException $e) {
            return $this->sendError('Invalid refresh token', [], 401);
        }
    }

    protected function createTokenOrRefreshToken($user, $isRefreshToken = false)
    {
        $customClaims = [
            'user_id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
        ];
        if ($isRefreshToken) {
            $customClaims['exp'] = Carbon::now()->addDays(self::REFRESH_TOKEN_EXPIRATION_DAYS)->timestamp;
        }

        return JWTAuth::claims($customClaims)->fromUser($user);
    }


    protected function respondWithToken($token, $refeshToken, $user = null)
    {
        $response = [
            'access_token' => $token,
            'refresh_token' => $refeshToken,
            'expire_refresh_token' => Carbon::now()->addDays(self::REFRESH_TOKEN_EXPIRATION_DAYS)->timestamp,
            'token_type' => 'bearer',
            'expires_in' => JWTAuth::factory()->getTTL() * 60
        ];

        if ($user !== null) {
            $response['user'] = $user;
        }

        return $this->sendResponse($response, 'Logged in successfully', 200);
    }
}
