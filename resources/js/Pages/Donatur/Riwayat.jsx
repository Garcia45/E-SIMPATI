import { Head } from '@inertiajs/react';
import DonaturLayout from '@/Layouts/DonaturLayout';

const statusBadge = {
    berhasil: 'bg-green-100 text-green-800',
    pending: 'bg-yellow-100 text-yellow-800',
    dibatalkan: 'bg-red-100 text-red-800',
    gagal: 'bg-red-100 text-red-700',
};

const statusLabel = {
    berhasil: 'Berhasil',
    pending: 'Pending',
    dibatalkan: 'Dibatalkan',
    gagal: 'Gagal',
};

const formatRupiah = (amount) =>
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount);

const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString('id-ID', {
        day: 'numeric', month: 'long', year: 'numeric',
        hour: '2-digit', minute: '2-digit',
    });

export default function Riwayat({ donasis }) {
    return (
        <DonaturLayout>
            <Head title="Riwayat Donasi" />

            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Riwayat Donasi</h1>
                <p className="text-gray-500 text-sm mt-1">Daftar semua donasi yang pernah Anda lakukan</p>
            </div>

            <div className="bg-white rounded-xl shadow p-6">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="bg-gray-50 text-left">
                                <th className="px-4 py-3 font-medium text-gray-600">Nama Siswa</th>
                                <th className="px-4 py-3 font-medium text-gray-600">Sekolah</th>
                                <th className="px-4 py-3 font-medium text-gray-600">Nominal</th>
                                <th className="px-4 py-3 font-medium text-gray-600">Metode</th>
                                <th className="px-4 py-3 font-medium text-gray-600">Status</th>
                                <th className="px-4 py-3 font-medium text-gray-600">Tanggal</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {donasis.map((donasi) => (
                                <tr key={donasi.id} className="hover:bg-gray-50">
                                    <td className="px-4 py-3 font-medium text-gray-800">{donasi.nama_siswa}</td>
                                    <td className="px-4 py-3 text-gray-600">{donasi.nama_sekolah}</td>
                                    <td className="px-4 py-3 text-gray-700">{formatRupiah(donasi.nominal)}</td>
                                    <td className="px-4 py-3 text-gray-600">{donasi.metode_pembayaran ?? '-'}</td>
                                    <td className="px-4 py-3">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusBadge[donasi.status_donasi]}`}>
                                            {statusLabel[donasi.status_donasi]}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 text-gray-500 text-xs">{formatDate(donasi.created_at)}</td>
                                </tr>
                            ))}
                            {donasis.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="px-4 py-8 text-center text-gray-400">
                                        Belum ada riwayat donasi
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </DonaturLayout>
    );
}
