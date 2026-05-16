// ini dashboard sekolah
import { Head, Link, router, usePage } from '@inertiajs/react';
import SekolahLayout from '@/Layouts/SekolahLayout';
import { Icon } from '@iconify/react';

const statusBadge = {
    butuh_bantuan: 'bg-green-100 text-green-800',
    terkunci: 'bg-yellow-100 text-yellow-800',
    sudah_terbantu: 'bg-gray-100 text-gray-600',
};

const statusLabel = {
    butuh_bantuan: 'Butuh Bantuan',
    terkunci: 'Terkunci',
    sudah_terbantu: 'Sudah Terbantu',
};

export default function Dashboard({ sekolah, siswas, statusAkun }) {
    const { flash } = usePage().props;

    const formatRupiah = (amount) =>
        new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount);

    const handleDelete = (id) => {
        if (confirm('Hapus data siswa ini?')) {
            router.delete(route('sekolah.siswa.destroy', id));
        }
    };

    return (
        <SekolahLayout>
            <Head title="Dashboard Sekolah" />

            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                        <Icon icon="mdi:town-hall" className="w-7 h-7 text-blue-600" />
                        {sekolah?.nama_sekolah ?? 'Dashboard Sekolah'}
                    </h1>
                    <p className="text-gray-500 text-sm mt-1">{sekolah?.kota_sekolah}</p>
                </div>
                {statusAkun === 'disetujui' && (
                    <Link
                        href={route('sekolah.siswa.create')}
                        className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition"
                    >
                        + Tambah Siswa
                    </Link>
                )}
            </div>

            {statusAkun === 'pending' && (
                <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 text-yellow-800 rounded-xl">
                    <p className="font-medium">Akun Anda sedang dalam proses verifikasi</p>
                    <p className="text-sm mt-1">Harap tunggu persetujuan dari admin sebelum dapat mengelola data siswa.</p>
                </div>
            )}

            {statusAkun === 'ditolak' && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-800 rounded-xl">
                    <p className="font-medium">Pendaftaran sekolah Anda ditolak</p>
                    <p className="text-sm mt-1">Silakan hubungi admin untuk informasi lebih lanjut.</p>
                </div>
            )}

            {flash?.success && (
                <div className="mb-4 p-3 bg-green-50 border border-green-200 text-green-700 rounded-lg text-sm">
                    {flash.success}
                </div>
            )}
            {flash?.error && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                    {flash.error}
                </div>
            )}

            <div className="bg-white rounded-xl shadow p-6">
                <h2 className="text-lg font-semibold text-gray-800 mb-4">Daftar Siswa</h2>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="bg-gray-50 text-left">
                                <th className="px-4 py-3 font-medium text-gray-600">Nama Siswa</th>
                                <th className="px-4 py-3 font-medium text-gray-600">Kelas</th>
                                <th className="px-4 py-3 font-medium text-gray-600">Jenjang</th>
                                <th className="px-4 py-3 font-medium text-gray-600">Jenis Kebutuhan</th>
                                <th className="px-4 py-3 font-medium text-gray-600">Nominal</th>
                                <th className="px-4 py-3 font-medium text-gray-600">Status</th>
                                <th className="px-4 py-3 font-medium text-gray-600">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {siswas.map((siswa) => (
                                <tr key={siswa.id} className="hover:bg-gray-50">
                                    <td className="px-4 py-3 font-medium">{siswa.nama_siswa}</td>
                                    <td className="px-4 py-3 text-gray-600">{siswa.kelas_siswa}</td>
                                    <td className="px-4 py-3 text-gray-600">{siswa.tingkat_sekolah}</td>
                                    <td className="px-4 py-3 text-gray-600">{siswa.jenis_kebutuhan}</td>
                                    <td className="px-4 py-3 text-gray-600">{formatRupiah(siswa.nominal_bantuan)}</td>
                                    <td className="px-4 py-3">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusBadge[siswa.status_siswa]}`}>
                                            {statusLabel[siswa.status_siswa]}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3">
                                        {statusAkun === 'disetujui' && (
                                            <div className="flex gap-2">
                                                <Link
                                                    href={route('sekolah.siswa.edit', siswa.id)}
                                                    className="px-3 py-1 bg-blue-600 text-white text-xs rounded-lg hover:bg-blue-700 transition"
                                                >
                                                    Edit
                                                </Link>
                                                <button
                                                    onClick={() => handleDelete(siswa.id)}
                                                    disabled={siswa.status_siswa !== 'butuh_bantuan'}
                                                    className="px-3 py-1 bg-red-600 text-white text-xs rounded-lg hover:bg-red-700 transition disabled:opacity-40 disabled:cursor-not-allowed"
                                                >
                                                    Hapus
                                                </button>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            ))}
                            {siswas.length === 0 && (
                                <tr>
                                    <td colSpan={7} className="px-4 py-6 text-center text-gray-400">
                                        Belum ada data siswa
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </SekolahLayout>
    );
}
