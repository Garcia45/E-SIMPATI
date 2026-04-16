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
        $totalSiswa = Siswa::count();
        $totalTerbantu = Siswa::where('status_siswa', 'sudah_terbantu')->count();
        $donaturAktif = User::where('peran', 'donatur')->count();
        $totalDonasi = Donasi::where('status_donasi', 'berhasil')->sum('nominal');

        $pendaftaranTerbaru = Sekolah::with('user')
            ->latest()
            ->take(5)
            ->get();

        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'total_siswa' => $totalSiswa,
                'total_terbantu' => $totalTerbantu,
                'donatur_aktif' => $donaturAktif,
                'total_donasi' => $totalDonasi,
            ],
            'pendaftaranTerbaru' => $pendaftaranTerbaru,
        ]);
    }

    public function pendaftaran(Request $request)
    {
        $query = Sekolah::with('user')->latest();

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
