<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Facades\ApiResponse;
use App\Http\Requests\Auth\LoginRequest;
use App\Http\Resources\UserResource;
use PHPOpenSourceSaver\JWTAuth\Exceptions\JWTException;

class AuthController extends Controller
{
    public function login(LoginRequest $request)
    {
        $credentials = $request->validated();

        if (! $token = auth('api')->attempt($credentials)) {
            return ApiResponse::unauthorized('auth.invalid_credentials');
        }

        $user = auth('api')->user();

        $user->load(['roles', 'permissions']);

        return ApiResponse::ok('auth.logged_in', [
            'user' => new UserResource($user),
            'access_token' => $token,
            'token_type' => 'bearer',
            'expires_in' => auth('api')->factory()->getTTL() * 60
        ]);
    }

    public function me()
    {
        $user = auth('api')->user();

        $user->load(['roles', 'permissions']);

        return ApiResponse::found(
            'auth.me',
            new UserResource($user)
        );
    }

    public function logout()
    {
        auth('api')->logout();

        return ApiResponse::ok('auth.logged_out');
    }

    public function refresh()
    {
        try {
            $newToken = auth('api')->refresh();

            return ApiResponse::ok('auth.token_refreshed', [
                'access_token' => $newToken,
                'token_type' => 'bearer',
                'expires_in' => auth('api')->factory()->getTTL() * 60
            ]);
        } catch (JWTException $e) {
            return ApiResponse::unauthorized('auth.refresh_expired');
        }
    }
}
