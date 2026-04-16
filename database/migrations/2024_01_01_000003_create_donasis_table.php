<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('donasis', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->foreignId('siswa_id')->unique()->constrained('siswas')->onDelete('cascade');
            $table->decimal('nominal', 15, 2);
            $table->string('metode_pembayaran')->nullable();
            $table->enum('status_donasi', ['pending', 'berhasil', 'gagal', 'dibatalkan'])->default('pending');
            $table->timestamp('waktu_kunci')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('donasis');
    }
};
