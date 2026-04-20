<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;
use Inertia\Response;
use Laravel\Socialite\Facades\Socialite;

class AuthenticatedSessionController extends Controller
{
    public function create(): Response
    {
        return Inertia::render('Auth/Login');
    }

    public function store(LoginRequest $request): RedirectResponse
    {
        $request->authenticate();

        $user = Auth::user();

        if ($user->peran === 'sekolah') {
            if (!$user->sekolah || $user->sekolah->status_akun !== 'disetujui') {
                Auth::logout();
                $request->session()->invalidate();
                $request->session()->regenerateToken();

                return back()->withErrors(['email' => 'Akun sekolah Anda belum disetujui oleh admin.']);
            }
        }

        $request->session()->regenerate();

        return match ($user->peran) {
            'admin' => redirect()->route('admin.dashboard'),
            'sekolah' => redirect()->route('sekolah.dashboard'),
            'donatur' => redirect()->route('donatur.dashboard'),
            default => redirect('/'),
        };
    }

    public function destroy(Request $request): RedirectResponse
    {
        Auth::guard('web')->logout();

        $request->session()->invalidate();

        $request->session()->regenerateToken();

        return redirect()->route('login');
    }

    public function redirectToGoogle()
    {
        return Socialite::driver('google')->redirect();
    }

    public function handleGoogleCallback()
    {
        $googleUser = Socialite::driver('google')->user();

        $user = User::where('google_id', $googleUser->id)
            ->orWhere('email', $googleUser->email)
            ->first();

        if ($user) {
            if (!$user->google_id) {
                $user->update(['google_id' => $googleUser->id]);
            }
        } else {
            $user = User::create([
                'nama_user' => $googleUser->name,
                'email' => $googleUser->email,
                'google_id' => $googleUser->id,
                'password' => Hash::make(str()->random(24)),
                'peran' => 'donatur',
            ]);
        }

        Auth::login($user);

        return match ($user->peran) {
            'admin' => redirect()->route('admin.dashboard'),
            'sekolah' => redirect()->route('sekolah.dashboard'),
            'donatur' => redirect()->route('donatur.dashboard'),
            default => redirect('/'),
        };
    }
}
