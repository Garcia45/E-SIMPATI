<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('siswas', function (Blueprint $table) {
            $table->id();
            $table->foreignId('sekolah_id')->constrained('sekolahs')->onDelete('cascade');
            $table->string('nama_siswa');
            $table->string('kelas_siswa');
            $table->enum('tingkat_sekolah', ['SD', 'SMP', 'SMA']);
            $table->string('jenis_kebutuhan');
            $table->decimal('nominal_bantuan', 15, 2);
            $table->enum('status_siswa', ['butuh_bantuan', 'terkunci', 'sudah_terbantu'])->default('butuh_bantuan');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('siswas');
    }
};
