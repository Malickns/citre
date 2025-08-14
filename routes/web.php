<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::get('/locations', function () {
    return Inertia::render('locations');
})->name('locations');

Route::get('/ventes', function () {
    return Inertia::render('ventes');
})->name('ventes');

Route::get('/apropos', function () {
    return Inertia::render('apropos');
})->name('apropos');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
