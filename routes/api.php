<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\StudentController;
use App\Http\Controllers\FacultyController;
use App\Http\Controllers\DepartmentController;
use App\Http\Controllers\CourseController;
use App\Http\Controllers\AcademicYearController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\AuthController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

// Auth
Route::post('register', [AuthController::class, 'register']);
Route::post('login', [AuthController::class, 'login']);
Route::middleware('auth:sanctum')->group(function () {
    Route::get('me', [AuthController::class, 'me']);
    Route::post('logout', [AuthController::class, 'logout']);
});

Route::apiResource('students', StudentController::class);
Route::get('students-archived', [StudentController::class, 'archived']);
Route::post('students/{id}/restore', [StudentController::class, 'restore']);
Route::delete('students/{id}/force', [StudentController::class, 'destroyForce']);

Route::apiResource('faculty', FacultyController::class);
Route::get('faculty-archived', [FacultyController::class, 'archived']);
Route::post('faculty/{id}/restore', [FacultyController::class, 'restore']);
Route::delete('faculty/{id}/force', [FacultyController::class, 'destroyForce']);
Route::apiResource('departments', DepartmentController::class);
Route::apiResource('courses', CourseController::class);
Route::apiResource('academic-years', AcademicYearController::class);

// Profile (auth required)
Route::middleware('auth:sanctum')->group(function () {
    Route::get('profile', [ProfileController::class, 'show']);
    Route::put('profile', [ProfileController::class, 'update']);
});
