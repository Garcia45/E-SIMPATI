<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Donasi extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'siswa_id',
        'nominal',
        'metode_pembayaran',
        'status_donasi',
        'waktu_kunci',
    ];

    protected function casts(): array
    {
        return [
            'waktu_kunci' => 'datetime',
            'nominal' => 'decimal:2',
        ];
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function siswa()
    {
        return $this->belongsTo(Siswa::class);
    }
}
