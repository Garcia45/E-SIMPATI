<?php

namespace App\Jobs;

use App\Models\Donasi;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\DB;

class AutoCancelDonasiTimeout implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public function handle(): void
    {
        $expiredDonasis = Donasi::with('siswa')
            ->where('status_donasi', 'pending')
            ->where('waktu_kunci', '<', now()->subMinutes(30))
            ->get();

        foreach ($expiredDonasis as $donasi) {
            DB::transaction(function () use ($donasi) {
                $donasi->update(['status_donasi' => 'dibatalkan']);
                if ($donasi->siswa) {
                    $donasi->siswa->update(['status_siswa' => 'butuh_bantuan']);
                }
            });
        }
    }
}
