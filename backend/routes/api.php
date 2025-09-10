<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\JobPostController;
use Illuminate\Support\Facades\Route;

// Authentication routes
Route::prefix('auth')->group(function () {
    Route::post('login', [AuthController::class, 'login']);

    Route::middleware('auth:sanctum')->group(function () {
        Route::post('logout', [AuthController::class, 'logout']);
        Route::get('me', [AuthController::class, 'currentUser']);
    });
});

// Job posts routes
Route::middleware('auth:sanctum')->prefix('job-posts')->group(function () {
    Route::get('/', [JobPostController::class, 'index']);
    Route::post('/', [JobPostController::class, 'store']);
    Route::get('/{jobPost}', [JobPostController::class, 'show']);
    Route::put('/{jobPost}', [JobPostController::class, 'update']);
    Route::patch('/{jobPost}', [JobPostController::class, 'update']);
    Route::delete('/{jobPost}', [JobPostController::class, 'destroy']);
    Route::get('/{jobPost}/applicants', [JobPostController::class, 'applicants']);
});
