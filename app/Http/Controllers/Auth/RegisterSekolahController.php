<?php

namespace App\Http\Controllers\Auth;

use App\Data\KotaKabupaten;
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
            'kota_sekolah' => ['required', 'string', 'max:255', function ($attribute, $value, $fail) {
                if (!KotaKabupaten::isValid($value)) {
                    $fail('Kota/Kabupaten tidak valid. Silakan pilih dari daftar yang tersedia.');
                }
            }],
            'no_telepon_sekolah' => ['required', 'string', 'regex:/^\+62[0-9]{9,13}$/', function ($attribute, $value, $fail) {
                // Validasi format nomor telepon Indonesia (+62 diikuti 9-13 digit)
                $number = preg_replace('/^\+62/', '', $value);
                if (strlen($number) < 9 || strlen($number) > 13) {
                    $fail('Nomor telepon harus 9-13 digit setelah +62.');
                }
            }],
            'email' => 'required|string|email|max:255|unique:users',
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
        ], [
            'no_telepon_sekolah.regex' => 'Format nomor telepon tidak valid. Gunakan format +62 diikuti 9-13 digit.',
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
