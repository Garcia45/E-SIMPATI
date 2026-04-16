import { Head, Link, router } from '@inertiajs/react';
import DonaturLayout from '@/Layouts/DonaturLayout';

const formatRupiah = (amount) =>
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount);

export default function DetailSiswa({ siswa }) {
    const isTerkunci = siswa.status_siswa === 'terkunci';
    const isSudahTerbantu = siswa.status_siswa === 'sudah_terbantu';

    const handleDonasi = () => {
        if (confirm(`Anda akan berdonasi untuk ${siswa.nama_siswa} sebesar ${formatRupiah(siswa.nominal_bantuan)}. Lanjutkan?`)) {
            router.post(route('donatur.donasi.proses', siswa.id));
        }
    };

    return (
        <DonaturLayout>
            <Head title={`Detail Siswa - ${siswa.nama_siswa}`} />

            <div className="mb-6">
                <Link href={route('donatur.dashboard')} className="text-blue-600 hover:underline text-sm">
                    &larr; Kembali ke Daftar Siswa
                </Link>
            </div>

            <div className="bg-white rounded-xl shadow p-8 max-w-2xl">
                <h1 className="text-2xl font-bold text-gray-800 mb-2">{siswa.nama_siswa}</h1>
                <p className="text-gray-500 text-sm mb-6">{siswa.nama_sekolah} &bull; {siswa.kota_sekolah}</p>

                <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-gray-50 rounded-lg p-4">
                        <p className="text-xs text-gray-500 uppercase tracking-wide">Kelas</p>
                        <p className="font-semibold text-gray-800 mt-1">{siswa.kelas_siswa}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                        <p className="text-xs text-gray-500 uppercase tracking-wide">Jenjang</p>
                        <p className="font-semibold text-gray-800 mt-1">{siswa.tingkat_sekolah}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                        <p className="text-xs text-gray-500 uppercase tracking-wide">Jenis Kebutuhan</p>
                        <p className="font-semibold text-gray-800 mt-1">{siswa.jenis_kebutuhan}</p>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-4">
                        <p className="text-xs text-blue-500 uppercase tracking-wide">Nominal Bantuan</p>
                        <p className="font-bold text-blue-700 text-lg mt-1">{formatRupiah(siswa.nominal_bantuan)}</p>
                    </div>
                </div>

                {isTerkunci && (
                    <div className="mb-4 p-4 bg-yellow-50 border border-yellow-200 text-yellow-800 rounded-lg">
                        <p className="font-medium">Sedang diproses donatur lain</p>
                        <p className="text-sm mt-1">Siswa ini sedang dalam proses donasi oleh donatur lain. Silakan coba beberapa saat lagi.</p>
                    </div>
                )}

                {isSudahTerbantu && (
                    <div className="mb-4 p-4 bg-green-50 border border-green-200 text-green-800 rounded-lg">
                        <p className="font-medium">Siswa ini sudah mendapat bantuan</p>
                        <p className="text-sm mt-1">Terima kasih kepada donatur yang telah membantu.</p>
                    </div>
                )}

                <button
                    onClick={handleDonasi}
                    disabled={isTerkunci || isSudahTerbantu}
                    className="w-full py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition disabled:opacity-40 disabled:cursor-not-allowed"
                >
                    {isTerkunci ? 'Sedang Diproses Donatur Lain' : isSudahTerbantu ? 'Sudah Terbantu' : 'Donasi Sekarang'}
                </button>
            </div>
        </DonaturLayout>
    );
}
