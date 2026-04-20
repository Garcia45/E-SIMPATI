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
        $siswas = Siswa::select('siswas.id', 'nama_siswa', 'sekolah_id', 'tingkat_sekolah', 'jenis_kebutuhan', 'nominal_bantuan', 'status_siswa')
            ->join('sekolahs', 'siswas.sekolah_id', '=', 'sekolahs.id')
            ->where('status_siswa', 'butuh_bantuan')
            ->select('siswas.id', 'nama_siswa', 'tingkat_sekolah', 'jenis_kebutuhan', 'nominal_bantuan', 'status_siswa', 'sekolahs.nama_sekolah', 'sekolahs.kota_sekolah')
            ->get();

        $kotaOptions = Siswa::join('sekolahs', 'siswas.sekolah_id', '=', 'sekolahs.id')
            ->where('status_siswa', 'butuh_bantuan')
            ->distinct()
            ->pluck('sekolahs.kota_sekolah');

        $kebutuhanOptions = Siswa::where('status_siswa', 'butuh_bantuan')
            ->distinct()
            ->pluck('jenis_kebutuhan');

        return Inertia::render('Donatur/Dashboard', [
            'siswas' => $siswas,
            'kotaOptions' => $kotaOptions,
            'kebutuhanOptions' => $kebutuhanOptions,
        ]);
    }

    public function detailSiswa(int $id)
    {
        $siswa = Siswa::select('siswas.id', 'nama_siswa', 'kelas_siswa', 'tingkat_sekolah', 'jenis_kebutuhan', 'nominal_bantuan', 'status_siswa', 'sekolahs.nama_sekolah', 'sekolahs.kota_sekolah')
            ->join('sekolahs', 'siswas.sekolah_id', '=', 'sekolahs.id')
            ->where('siswas.id', $id)
            ->firstOrFail();

        return Inertia::render('Donatur/DetailSiswa', [
            'siswa' => $siswa,
        ]);
    }

    public function riwayat()
    {
        $donasis = Donasi::select('donasis.id', 'nominal', 'metode_pembayaran', 'status_donasi', 'donasis.created_at', 'siswas.nama_siswa', 'sekolahs.nama_sekolah')
            ->join('siswas', 'donasis.siswa_id', '=', 'siswas.id')
            ->join('sekolahs', 'siswas.sekolah_id', '=', 'sekolahs.id')
            ->where('donasis.user_id', Auth::id())
            ->latest('donasis.created_at')
            ->get();

        return Inertia::render('Donatur/Riwayat', [
            'donasis' => $donasis,
        ]);
    }
}
