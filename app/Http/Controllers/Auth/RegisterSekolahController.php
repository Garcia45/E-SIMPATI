<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\Sekolah;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules;
use Inertia\Inertia;
use Inertia\Response;

class RegisterSekolahController extends Controller
{
    public function create(): Response
    {
        return Inertia::render('Auth/RegisterSekolah');
    }

    public function store(Request $request): RedirectResponse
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

        return back()->with('success', 'Pendaftaran berhasil! Akun Anda sedang menunggu persetujuan admin.');
    }
}
