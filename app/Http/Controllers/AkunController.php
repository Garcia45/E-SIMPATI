<?php

namespace App\Http\Controllers;

use App\Models\Sekolah;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class AkunController extends Controller
{
    public function index()
    {
        $users = User::select('id', 'nama_user', 'email', 'no_telepon', 'peran', 'created_at')
            ->with('sekolah:id,user_id,status_akun')
            ->get();

        $sekolahs = Sekolah::select('id', 'user_id', 'nama_sekolah', 'kota_sekolah', 'no_telepon_sekolah', 'status_akun', 'created_at')
            ->with('user:id,email')
            ->get();

        $donaturs = User::select('id', 'nama_user', 'email', 'no_telepon', 'created_at')
            ->where('peran', 'donatur')
            ->withCount(['donasis as donasis_count' => function ($query) {
                $query->where('status_donasi', 'berhasil');
            }])
            ->get();

        $admins = User::select('id', 'nama_user', 'email', 'created_at')
            ->where('peran', 'admin')
            ->get();

        $stats = DB::selectOne("
            SELECT 
                (SELECT COUNT(*) FROM users) as total_akun,
                (SELECT COUNT(*) FROM sekolahs WHERE status_akun = 'disetujui') as sekolah_aktif,
                (SELECT COUNT(*) FROM users WHERE peran = 'donatur') as total_donatur,
                (SELECT COUNT(*) FROM sekolahs WHERE status_akun = 'pending') as akun_pending
        ");

        return Inertia::render('Admin/Akun', [
            'users' => $users,
            'sekolahs' => $sekolahs,
            'donaturs' => $donaturs,
            'admins' => $admins,
            'stats' => [
                'total_akun' => $stats->total_akun,
                'sekolah_aktif' => $stats->sekolah_aktif,
                'total_donatur' => $stats->total_donatur,
                'akun_pending' => $stats->akun_pending,
            ],
        ]);
    }

    public function nonaktifkanSekolah(int $id)
    {
        $sekolah = Sekolah::findOrFail($id);
        $sekolah->update(['status_akun' => 'ditolak']);

        return back()->with('success', 'Akun sekolah berhasil dinonaktifkan.');
    }

    public function aktifkanSekolah(int $id)
    {
        $sekolah = Sekolah::findOrFail($id);
        $sekolah->update(['status_akun' => 'disetujui']);

        return back()->with('success', 'Akun sekolah berhasil diaktifkan.');
    }
}
