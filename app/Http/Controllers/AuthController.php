<?php

namespace App\Http\Controllers;

use App\Models\Sekolah;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules;
use Inertia\Inertia;
use Laravel\Socialite\Facades\Socialite;

class AuthController extends Controller
{
    public function showLogin()
    {
        return Inertia::render('Auth/Login');
    }

    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        if (!Auth::attempt($request->only('email', 'password'), $request->boolean('remember'))) {
            return back()->withErrors(['email' => 'Email atau password salah.']);
        }

        $request->session()->regenerate();

        $user = Auth::user();

        return match ($user->peran) {
            'admin' => redirect()->route('admin.dashboard'),
            'sekolah' => redirect()->route('sekolah.dashboard'),
            'donatur' => redirect()->route('donatur.dashboard'),
            default => redirect('/'),
        };
    }

    public function showRegisterDonatur()
    {
        return Inertia::render('Auth/RegisterDonatur');
    }

    public function registerDonatur(Request $request)
    {
        $request->validate([
            'nama_user' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'no_telepon' => 'nullable|string|max:20',
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
        ]);

        $user = User::create([
            'nama_user' => $request->nama_user,
            'email' => $request->email,
            'no_telepon' => $request->no_telepon,
            'password' => Hash::make($request->password),
            'peran' => 'donatur',
        ]);

        Auth::login($user);

        return redirect()->route('donatur.dashboard');
    }

    public function showRegisterSekolah()
    {
        return Inertia::render('Auth/RegisterSekolah');
    }

    public function registerSekolah(Request $request)
    {
        $request->validate([
            'nama_sekolah' => 'required|string|max:255',
            'kota_sekolah' => 'required|string|max:255',
            'no_telepon_sekolah' => 'required|string|max:20',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
        ]);

        $user = User::create([
            'nama_user' => $request->nama_sekolah,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'peran' => 'sekolah',
        ]);

        Sekolah::create([
            'user_id' => $user->id,
            'nama_sekolah' => $request->nama_sekolah,
            'kota_sekolah' => $request->kota_sekolah,
            'no_telepon_sekolah' => $request->no_telepon_sekolah,
            'status_akun' => 'pending',
        ]);

        Auth::login($user);

        return redirect()->route('sekolah.dashboard')
            ->with('info', 'Pendaftaran berhasil. Akun Anda sedang menunggu persetujuan admin.');
    }

    public function logout(Request $request)
    {
        Auth::logout();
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
