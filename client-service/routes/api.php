<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\User\UserController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::group(['prefix' => 'auth'], function () {
    Route::post('/login', AuthController::class.'@login');
    Route::post('/register', AuthController::class.'@register');
    Route::post('/logout', AuthController::class.'@logout')->middleware('jwt.auth');
    Route::post('/refresh', AuthController::class.'@refresh');
    Route::get('/me', AuthController::class.'@me')->middleware('jwt.auth');
});

Route::resource('users', UserController::class);
