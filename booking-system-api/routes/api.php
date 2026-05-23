<?php

use App\Http\Controllers\Api\RoomController;
use App\Http\Controllers\Api\BookingController;
use App\Http\Controllers\Api\AuthController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// Auth Routes
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);
    
    // Admin Only Routes
    Route::middleware('admin')->group(function () {
        Route::get('/admin/bookings', [BookingController::class, 'index']);
        Route::put('/bookings/{id}', [BookingController::class, 'update']); // Route sửa đặt chỗ
        Route::delete('/bookings/{id}', [BookingController::class, 'destroy']);
    });
});

// Public Routes
Route::get('/rooms', [RoomController::class, 'index']);
Route::get('/rooms/{id}/bookings', [RoomController::class, 'bookings']);
Route::post('/bookings', [BookingController::class, 'store']);
