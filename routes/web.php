<?php

use App\Http\Controllers\AdminController;
use App\Http\Controllers\AkunController;
use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\Auth\RegisterDonaturController;
use App\Http\Controllers\Auth\RegisterSekolahController;
use App\Http\Controllers\Auth\PasswordResetLinkController;
use App\Http\Controllers\DonasiController;
use App\Http\Controllers\DonaturController;
use App\Http\Controllers\SekolahController;
use Illuminate\Support\Facades\Route;

// Redirect root
Route::get('/', function () {
    return redirect()->route('login');
});

// Auth routes
Route::middleware('guest')->group(function () {
    Route::get('/login', [AuthenticatedSessionController::class, 'create'])->name('login');
    Route::post('/login', [AuthenticatedSessionController::class, 'store']);

    Route::get('/register-donatur', [RegisterDonaturController::class, 'create'])->name('register.donatur');
    Route::post('/register-donatur', [RegisterDonaturController::class, 'store']);

    Route::get('/register-sekolah', [RegisterSekolahController::class, 'create'])->name('register.sekolah');
    Route::post('/register-sekolah', [RegisterSekolahController::class, 'store']);

    Route::get('/auth/google', [AuthenticatedSessionController::class, 'redirectToGoogle'])->name('auth.google');
    Route::get('/auth/google/callback', [AuthenticatedSessionController::class, 'handleGoogleCallback']);

    Route::get('/forgot-password', [PasswordResetLinkController::class, 'create'])->name('password.request');
    Route::post('/forgot-password', [PasswordResetLinkController::class, 'store'])->name('password.email');
});

Route::post('/logout', [AuthenticatedSessionController::class, 'destroy'])->name('logout')->middleware('auth');

// Admin routes
Route::middleware(['auth', 'role:admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/dashboard', [AdminController::class, 'dashboard'])->name('dashboard');
    Route::get('/pendaftaran', [AdminController::class, 'pendaftaran'])->name('pendaftaran');
    Route::put('/pendaftaran/{id}/approve', [AdminController::class, 'approve'])->name('pendaftaran.approve');
    Route::put('/pendaftaran/{id}/reject', [AdminController::class, 'reject'])->name('pendaftaran.reject');

    Route::get('/akun', [AkunController::class, 'index'])->name('akun');
    Route::put('/akun/sekolah/{id}/nonaktifkan', [AkunController::class, 'nonaktifkanSekolah'])->name('akun.sekolah.nonaktifkan');
    Route::put('/akun/sekolah/{id}/aktifkan', [AkunController::class, 'aktifkanSekolah'])->name('akun.sekolah.aktifkan');
});

// Sekolah routes
Route::middleware(['auth', 'role:sekolah'])->prefix('sekolah')->name('sekolah.')->group(function () {
    Route::get('/dashboard', [SekolahController::class, 'dashboard'])->name('dashboard');

    Route::middleware('sekolah-approved')->group(function () {
        Route::get('/siswa/create', [SekolahController::class, 'create'])->name('siswa.create');
        Route::post('/siswa', [SekolahController::class, 'store'])->name('siswa.store');
        Route::get('/siswa/{id}/edit', [SekolahController::class, 'edit'])->name('siswa.edit');
        Route::put('/siswa/{id}', [SekolahController::class, 'update'])->name('siswa.update');
        Route::delete('/siswa/{id}', [SekolahController::class, 'destroy'])->name('siswa.destroy');
    });
});

// Donatur routes
Route::middleware(['auth', 'role:donatur'])->name('donatur.')->group(function () {
    Route::get('/donatur/dashboard', [DonaturController::class, 'dashboard'])->name('dashboard');
    Route::get('/donatur/riwayat', [DonaturController::class, 'riwayat'])->name('riwayat');
    Route::get('/siswa/{id}', [DonaturController::class, 'detailSiswa'])->name('siswa.detail');

    Route::post('/donasi/{id}/proses', [DonasiController::class, 'proses'])->name('donasi.proses');
    Route::get('/donasi/{id}/payment', [DonasiController::class, 'showPayment'])->name('donasi.payment');
    Route::put('/donasi/{id}/konfirmasi', [DonasiController::class, 'konfirmasi'])->name('donasi.konfirmasi');
    Route::delete('/donasi/{id}/batal', [DonasiController::class, 'batal'])->name('donasi.batal');
});
