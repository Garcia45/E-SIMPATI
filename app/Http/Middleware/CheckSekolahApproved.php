<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckSekolahApproved
{
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        if (!$user || !$user->sekolah || $user->sekolah->status_akun !== 'disetujui') {
            return redirect()->route('sekolah.dashboard')
                ->with('error', 'Akun sekolah Anda belum disetujui oleh admin.');
        }

        return $next($request);
    }
}
