<?php

namespace App\Http\Controllers;

use App\Models\Donasi;
use App\Models\Siswa;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class DonasiController extends Controller
{
    public function proses(int $siswaId)
    {
        try {
            DB::transaction(function () use ($siswaId, &$donasi) {
                $siswa = Siswa::lockForUpdate()->findOrFail($siswaId);

                if ($siswa->status_siswa !== 'butuh_bantuan') {
                    abort(409, 'Siswa ini sudah sedang diproses oleh donatur lain.');
                }

                $siswa->update(['status_siswa' => 'terkunci']);

                $donasi = Donasi::create([
                    'user_id' => Auth::id(),
                    'siswa_id' => $siswaId,
                    'nominal' => $siswa->nominal_bantuan,
                    'status_donasi' => 'pending',
                    'waktu_kunci' => now(),
                ]);
            });

            return redirect()->route('donasi.payment', $donasi->id);
        } catch (\Exception $e) {
            return back()->with('error', $e->getMessage());
        }
    }

    public function showPayment(int $donasiId)
    {
        $donasi = Donasi::with('siswa.sekolah')
            ->where('user_id', Auth::id())
            ->findOrFail($donasiId);

        if ($donasi->status_donasi !== 'pending') {
            return redirect()->route('donatur.riwayat');
        }

        return Inertia::render('Donatur/PaymentGateway', [
            'donasi' => [
                'id' => $donasi->id,
                'nama_siswa' => $donasi->siswa->nama_siswa,
                'nama_sekolah' => $donasi->siswa->sekolah->nama_sekolah,
                'nominal' => $donasi->nominal,
                'waktu_kunci' => $donasi->waktu_kunci,
                'status_donasi' => $donasi->status_donasi,
            ],
        ]);
    }

    public function konfirmasi(Request $request, int $donasiId)
    {
        $request->validate([
            'metode_pembayaran' => 'required|in:Transfer Bank,E-Wallet',
        ]);

        $donasi = Donasi::with('siswa')
            ->where('user_id', Auth::id())
            ->findOrFail($donasiId);

        if ($donasi->status_donasi !== 'pending') {
            return back()->with('error', 'Donasi ini sudah tidak dalam status pending.');
        }

        if ($donasi->waktu_kunci->addMinutes(30)->isPast()) {
            $donasi->update(['status_donasi' => 'gagal']);
            $donasi->siswa->update(['status_siswa' => 'butuh_bantuan']);
            return back()->with('error', 'Waktu pembayaran telah habis. Silakan coba lagi.');
        }

        DB::transaction(function () use ($donasi, $request) {
            $donasi->update([
                'status_donasi' => 'berhasil',
                'metode_pembayaran' => $request->metode_pembayaran,
            ]);
            $donasi->siswa->update(['status_siswa' => 'sudah_terbantu']);
        });

        return redirect()->route('donatur.riwayat')
            ->with('success', 'Donasi berhasil dikonfirmasi. Terima kasih atas kontribusi Anda!');
    }

    public function batal(int $donasiId)
    {
        $donasi = Donasi::with('siswa')
            ->where('user_id', Auth::id())
            ->findOrFail($donasiId);

        if ($donasi->status_donasi !== 'pending') {
            return back()->with('error', 'Donasi ini tidak dapat dibatalkan.');
        }

        DB::transaction(function () use ($donasi) {
            $donasi->update(['status_donasi' => 'dibatalkan']);
            $donasi->siswa->update(['status_siswa' => 'butuh_bantuan']);
        });

        return redirect()->route('donatur.dashboard')
            ->with('info', 'Donasi telah dibatalkan.');
    }
}
