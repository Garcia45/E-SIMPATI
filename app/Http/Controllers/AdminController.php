<?php

namespace App\Http\Controllers;

use App\Models\Donasi;
use App\Models\Sekolah;
use App\Models\Siswa;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AdminController extends Controller
{
    public function dashboard()
    {
        $stats = \Illuminate\Support\Facades\DB::selectOne("
            SELECT 
                (SELECT COUNT(*) FROM siswas) as total_siswa,
                (SELECT COUNT(*) FROM siswas WHERE status_siswa = 'sudah_terbantu') as total_terbantu,
                (SELECT COUNT(*) FROM users WHERE peran = 'donatur') as donatur_aktif,
                (SELECT COALESCE(SUM(nominal), 0) FROM donasis WHERE status_donasi = 'berhasil') as total_donasi
        ");

        $pendaftaranTerbaru = Sekolah::select('id', 'user_id', 'nama_sekolah', 'kota_sekolah', 'status_akun', 'created_at')
            ->with('user:id,email')
            ->latest()
            ->take(5)
            ->get();

        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'total_siswa' => $stats->total_siswa,
                'total_terbantu' => $stats->total_terbantu,
                'donatur_aktif' => $stats->donatur_aktif,
                'total_donasi' => $stats->total_donasi,
            ],
            'pendaftaranTerbaru' => $pendaftaranTerbaru,
        ]);
    }

    public function pendaftaran(Request $request)
    {
        $query = Sekolah::select('id', 'user_id', 'nama_sekolah', 'kota_sekolah', 'no_telepon_sekolah', 'status_akun', 'created_at')
            ->with('user:id,email')
            ->latest();

        if ($request->filled('status') && $request->status !== 'semua') {
            $query->where('status_akun', $request->status);
        }

        $pendaftaran = $query->get();

        return Inertia::render('Admin/Pendaftaran', [
            'pendaftaran' => $pendaftaran,
            'filterStatus' => $request->status ?? 'semua',
        ]);
    }

    public function approve(int $id)
    {
        $sekolah = Sekolah::findOrFail($id);
        $sekolah->update(['status_akun' => 'disetujui']);

        return back()->with('success', 'Pendaftaran sekolah berhasil disetujui.');
    }

    public function reject(int $id)
    {
        $sekolah = Sekolah::findOrFail($id);
        $sekolah->update(['status_akun' => 'ditolak']);

        return back()->with('success', 'Pendaftaran sekolah telah ditolak.');
    }
}
