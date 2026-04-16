<?php

namespace Database\Seeders;

use App\Models\Donasi;
use App\Models\Sekolah;
use App\Models\Siswa;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DemoSeeder extends Seeder
{
    public function run(): void
    {
        // Sekolah 1
        $userSekolah1 = User::firstOrCreate(
            ['email' => 'sdn1bandung@simpati.com'],
            [
                'nama_user' => 'SDN 1 Bandung',
                'password' => Hash::make('sekolah123'),
                'peran' => 'sekolah',
            ]
        );

        $sekolah1 = Sekolah::firstOrCreate(
            ['user_id' => $userSekolah1->id],
            [
                'nama_sekolah' => 'SDN 1 Bandung',
                'kota_sekolah' => 'Bandung',
                'no_telepon_sekolah' => '022-1234567',
                'status_akun' => 'disetujui',
            ]
        );

        // Sekolah 2
        $userSekolah2 = User::firstOrCreate(
            ['email' => 'smpn2jakarta@simpati.com'],
            [
                'nama_user' => 'SMPN 2 Jakarta',
                'password' => Hash::make('sekolah123'),
                'peran' => 'sekolah',
            ]
        );

        $sekolah2 = Sekolah::firstOrCreate(
            ['user_id' => $userSekolah2->id],
            [
                'nama_sekolah' => 'SMPN 2 Jakarta',
                'kota_sekolah' => 'Jakarta',
                'no_telepon_sekolah' => '021-7654321',
                'status_akun' => 'disetujui',
            ]
        );

        // Siswa - Sekolah 1
        $siswa1 = Siswa::firstOrCreate(
            ['sekolah_id' => $sekolah1->id, 'nama_siswa' => 'Budi Santoso'],
            [
                'kelas_siswa' => '5A',
                'tingkat_sekolah' => 'SD',
                'jenis_kebutuhan' => 'Biaya SPP',
                'nominal_bantuan' => 500000,
                'status_siswa' => 'butuh_bantuan',
            ]
        );

        Siswa::firstOrCreate(
            ['sekolah_id' => $sekolah1->id, 'nama_siswa' => 'Siti Aminah'],
            [
                'kelas_siswa' => '4B',
                'tingkat_sekolah' => 'SD',
                'jenis_kebutuhan' => 'Seragam Sekolah',
                'nominal_bantuan' => 350000,
                'status_siswa' => 'butuh_bantuan',
            ]
        );

        Siswa::firstOrCreate(
            ['sekolah_id' => $sekolah1->id, 'nama_siswa' => 'Andi Pratama'],
            [
                'kelas_siswa' => '6A',
                'tingkat_sekolah' => 'SD',
                'jenis_kebutuhan' => 'Buku Pelajaran',
                'nominal_bantuan' => 250000,
                'status_siswa' => 'sudah_terbantu',
            ]
        );

        // Siswa - Sekolah 2
        Siswa::firstOrCreate(
            ['sekolah_id' => $sekolah2->id, 'nama_siswa' => 'Dewi Rahayu'],
            [
                'kelas_siswa' => '8C',
                'tingkat_sekolah' => 'SMP',
                'jenis_kebutuhan' => 'Biaya Ujian',
                'nominal_bantuan' => 750000,
                'status_siswa' => 'butuh_bantuan',
            ]
        );

        Siswa::firstOrCreate(
            ['sekolah_id' => $sekolah2->id, 'nama_siswa' => 'Reza Firmansyah'],
            [
                'kelas_siswa' => '9A',
                'tingkat_sekolah' => 'SMP',
                'jenis_kebutuhan' => 'Sepatu & Tas',
                'nominal_bantuan' => 450000,
                'status_siswa' => 'butuh_bantuan',
            ]
        );

        // Donatur 1
        User::firstOrCreate(
            ['email' => 'donatur1@simpati.com'],
            [
                'nama_user' => 'Hendra Wijaya',
                'password' => Hash::make('donatur123'),
                'no_telepon' => '08111234567',
                'peran' => 'donatur',
            ]
        );

        // Donatur 2
        User::firstOrCreate(
            ['email' => 'donatur2@simpati.com'],
            [
                'nama_user' => 'Rina Susanti',
                'password' => Hash::make('donatur123'),
                'no_telepon' => '08229876543',
                'peran' => 'donatur',
            ]
        );
    }
}
