<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\CareerProfileController;
use App\Http\Controllers\CvController;
use App\Http\Controllers\ContentLibraryController;
use App\Http\Controllers\ExportController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard', [
        'profiles' => auth()->user()->careerProfiles()->with('cvs')->get(),
    ]);
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware(['auth', 'verified'])->group(function () {
    // Career Profiles
    Route::resource('profiles', CareerProfileController::class);

    // CVs
    Route::resource('cvs', CvController::class);
    Route::get('/cvs/{cv}/builder', [CvController::class, 'builder'])->name('cvs.builder');
    Route::post('/cvs/{cv}/sections', [CvController::class, 'updateSections'])->name('cvs.sections.update');
    Route::post('/cvs/{cv}/content', [CvController::class, 'updateContent'])->name('cvs.content.update');

    // Content Library (Dynamic type)
    Route::get('/library', [ContentLibraryController::class, 'index'])->name('library.index');
    Route::post('/library/{type}', [ContentLibraryController::class, 'store'])->name('library.store');
    Route::put('/library/{type}/{id}', [ContentLibraryController::class, 'update'])->name('library.update');
    Route::delete('/library/{type}/{id}', [ContentLibraryController::class, 'destroy'])->name('library.destroy');

    // Export
    Route::get('/cvs/{cv}/export', [ExportController::class, 'export'])->name('cvs.export');

    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
