<?php

namespace App\Http\Controllers;

use App\Models\Donasi;
use App\Models\Siswa;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class DonaturController extends Controller
{
    public function dashboard()
    {
        $siswas = Siswa::with('sekolah')
            ->where('status_siswa', 'butuh_bantuan')
            ->get()
            ->map(function ($siswa) {
                return [
                    'id' => $siswa->id,
                    'nama_siswa' => $siswa->nama_siswa,
                    'nama_sekolah' => $siswa->sekolah->nama_sekolah,
                    'kota_sekolah' => $siswa->sekolah->kota_sekolah,
                    'tingkat_sekolah' => $siswa->tingkat_sekolah,
                    'jenis_kebutuhan' => $siswa->jenis_kebutuhan,
                    'nominal_bantuan' => $siswa->nominal_bantuan,
                    'status_siswa' => $siswa->status_siswa,
                ];
            });

        $kotaOptions = Siswa::with('sekolah')
            ->where('status_siswa', 'butuh_bantuan')
            ->get()
            ->pluck('sekolah.kota_sekolah')
            ->unique()
            ->values();

        $kebutuhanOptions = Siswa::where('status_siswa', 'butuh_bantuan')
            ->pluck('jenis_kebutuhan')
            ->unique()
            ->values();

        return Inertia::render('Donatur/Dashboard', [
            'siswas' => $siswas,
            'kotaOptions' => $kotaOptions,
            'kebutuhanOptions' => $kebutuhanOptions,
        ]);
    }

    public function detailSiswa(int $id)
    {
        $siswa = Siswa::with('sekolah')->findOrFail($id);

        return Inertia::render('Donatur/DetailSiswa', [
            'siswa' => [
                'id' => $siswa->id,
                'nama_siswa' => $siswa->nama_siswa,
                'kelas_siswa' => $siswa->kelas_siswa,
                'tingkat_sekolah' => $siswa->tingkat_sekolah,
                'jenis_kebutuhan' => $siswa->jenis_kebutuhan,
                'nominal_bantuan' => $siswa->nominal_bantuan,
                'status_siswa' => $siswa->status_siswa,
                'nama_sekolah' => $siswa->sekolah->nama_sekolah,
                'kota_sekolah' => $siswa->sekolah->kota_sekolah,
            ],
        ]);
    }

    public function riwayat()
    {
        $donasis = Donasi::with('siswa.sekolah')
            ->where('user_id', Auth::id())
            ->latest()
            ->get()
            ->map(function ($donasi) {
                return [
                    'id' => $donasi->id,
                    'nama_siswa' => $donasi->siswa->nama_siswa,
                    'nama_sekolah' => $donasi->siswa->sekolah->nama_sekolah,
                    'nominal' => $donasi->nominal,
                    'metode_pembayaran' => $donasi->metode_pembayaran,
                    'status_donasi' => $donasi->status_donasi,
                    'created_at' => $donasi->created_at,
                ];
            });

        return Inertia::render('Donatur/Riwayat', [
            'donasis' => $donasis,
        ]);
    }
}
