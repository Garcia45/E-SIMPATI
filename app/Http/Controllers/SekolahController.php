<?php

namespace App\Http\Controllers;

use App\Models\Siswa;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class SekolahController extends Controller
{
    public function dashboard()
    {
        $sekolah = Auth::user()->sekolah;

        $siswas = $sekolah
            ? Siswa::select('id', 'nama_siswa', 'kelas_siswa', 'tingkat_sekolah', 'jenis_kebutuhan', 'nominal_bantuan', 'status_siswa', 'created_at')
                ->where('sekolah_id', $sekolah->id)
                ->latest()
                ->get()
            : collect();

        return Inertia::render('Sekolah/Dashboard', [
            'sekolah' => $sekolah ? [
                'id' => $sekolah->id,
                'nama_sekolah' => $sekolah->nama_sekolah,
                'kota_sekolah' => $sekolah->kota_sekolah,
                'no_telepon_sekolah' => $sekolah->no_telepon_sekolah,
                'email' => $sekolah->user->email,
                'status_akun' => $sekolah->status_akun,
            ] : null,
            'siswas' => $siswas,
            'statusAkun' => $sekolah?->status_akun ?? 'pending',
        ]);
    }

    public function create()
    {
        return Inertia::render('Sekolah/TambahSiswa');
    }

    public function store(Request $request)
    {
        $request->validate([
            'nama_siswa' => 'required|string|max:255',
            'kelas_siswa' => 'required|string|max:50',
            'tingkat_sekolah' => 'required|in:SD,SMP,SMA',
            'jenis_kebutuhan' => 'required|in:Biaya SPP,Buku,Seragam,ATK',
            'nominal_bantuan' => 'required|numeric|min:0',
        ]);

        $sekolah = Auth::user()->sekolah;

        $sekolah->siswas()->create([
            'nama_siswa' => $request->nama_siswa,
            'kelas_siswa' => $request->kelas_siswa,
            'tingkat_sekolah' => $request->tingkat_sekolah,
            'jenis_kebutuhan' => $request->jenis_kebutuhan,
            'nominal_bantuan' => $request->nominal_bantuan,
            'status_siswa' => 'butuh_bantuan',
        ]);

        return redirect()->route('sekolah.dashboard')
            ->with('success', 'Data siswa berhasil ditambahkan.');
    }

    public function edit(int $id)
    {
        $sekolah = Auth::user()->sekolah;
        $siswa = Siswa::select('id', 'nama_siswa', 'kelas_siswa', 'tingkat_sekolah', 'jenis_kebutuhan', 'nominal_bantuan')
            ->where('sekolah_id', $sekolah->id)
            ->where('id', $id)
            ->firstOrFail();

        return Inertia::render('Sekolah/EditSiswa', [
            'siswa' => $siswa,
        ]);
    }

    public function update(Request $request, int $id)
    {
        $request->validate([
            'nama_siswa' => 'required|string|max:255',
            'kelas_siswa' => 'required|string|max:50',
            'tingkat_sekolah' => 'required|in:SD,SMP,SMA',
            'jenis_kebutuhan' => 'required|in:Biaya SPP,Buku,Seragam,ATK',
            'nominal_bantuan' => 'required|numeric|min:0',
        ]);

        $sekolah = Auth::user()->sekolah;
        $siswa = $sekolah->siswas()->findOrFail($id);

        $siswa->update([
            'nama_siswa' => $request->nama_siswa,
            'kelas_siswa' => $request->kelas_siswa,
            'tingkat_sekolah' => $request->tingkat_sekolah,
            'jenis_kebutuhan' => $request->jenis_kebutuhan,
            'nominal_bantuan' => $request->nominal_bantuan,
        ]);

        return redirect()->route('sekolah.dashboard')
            ->with('success', 'Data siswa berhasil diperbarui.');
    }

    public function destroy(int $id)
    {
        $sekolah = Auth::user()->sekolah;
        $siswa = $sekolah->siswas()->findOrFail($id);

        if ($siswa->status_siswa !== 'butuh_bantuan') {
            return back()->with('error', 'Siswa tidak dapat dihapus karena sedang dalam proses donasi.');
        }

        $siswa->delete();

        return back()->with('success', 'Data siswa berhasil dihapus.');
    }
}
