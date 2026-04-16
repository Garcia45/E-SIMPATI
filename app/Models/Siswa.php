<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Siswa extends Model
{
    use HasFactory;

    protected $fillable = [
        'sekolah_id',
        'nama_siswa',
        'kelas_siswa',
        'tingkat_sekolah',
        'jenis_kebutuhan',
        'nominal_bantuan',
        'status_siswa',
    ];

    public function sekolah()
    {
        return $this->belongsTo(Sekolah::class);
    }

    public function donasi()
    {
        return $this->hasOne(Donasi::class);
    }
}
