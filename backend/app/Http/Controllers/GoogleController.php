<?php

namespace App\Http\Controllers;

use App\Http\Controllers\BaseController;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Laravel\Socialite\Facades\Socialite;
use Tymon\JWTAuth\Facades\JWTAuth;

class GoogleController extends BaseController
{
    private const REFRESH_TOKEN_EXPIRATION_DAYS = 7;
    public function getGoogleLoginUrl()
    {
        /** @var \Laravel\Socialite\Two\GoogleProvider  */
        $driver = Socialite::driver('google');
        return $this->sendResponse(['url' => $driver->stateless()->redirect()->getTargetUrl()], 'Get Goole Login Url Successfully', 200);
    }

    public function handleGoogleCallback()
    {
        try {
            /** @var \Laravel\Socialite\Two\GoogleProvider  */
            $driver = Socialite::driver('google');
            $googleUser = $driver->stateless()->user();

            $user = User::where('email', $googleUser->email)->first();
            if (!$user) {
                $newUser = User::create([
                    'email' => $googleUser->email,
                    'name' => $googleUser->name,
                    'google_id' => $googleUser->id,
                    'password' => '123',
                ]);

                $user = User::where('email', $newUser->email)->first();
            }

            $token = $this->createTokenOrRefreshToken($user);
            $refreshToken = $this->createTokenOrRefreshToken($user, true);
            return $this->respondWithToken($token, $refreshToken, $user);
        } catch (\Exception $exception) {
            return $this->sendError('Google sign in failed', [], 400);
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
