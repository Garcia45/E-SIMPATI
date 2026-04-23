import { Head, Link, router, usePage } from '@inertiajs/react';
import SekolahLayout from '@/Layouts/SekolahLayout';
import { Icon } from '@iconify/react';
import { useState, useMemo } from 'react';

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
    const [search, setSearch] = useState('');

    const formatRupiah = (amount) =>
        new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount);

    const handleDelete = (id) => {
        if (confirm('Hapus data siswa ini?')) {
            router.delete(route('sekolah.siswa.destroy', id));
        }
    };

    const filteredSiswas = useMemo(() => {
        if (!search.trim()) return siswas;
        const keyword = search.toLowerCase();
        return siswas.filter((siswa) =>
            siswa.nama_siswa.toLowerCase().includes(keyword) ||
            siswa.kelas_siswa.toLowerCase().includes(keyword) ||
            siswa.jenis_kebutuhan.toLowerCase().includes(keyword) ||
            siswa.tingkat_sekolah.toLowerCase().includes(keyword)
        );
    }, [siswas, search]);

    // Statistik donasi
    const stats = useMemo(() => {
        const total = siswas.length;
        const terbantu = siswas.filter(s => s.status_siswa === 'sudah_terbantu').length;
        const persentase = total > 0 ? Math.round((terbantu / total) * 100) : 0;

        const jenisKebutuhan = ['Biaya SPP', 'Buku', 'Seragam', 'ATK'];
        const byJenis = jenisKebutuhan.map(jenis => {
            const totalJenis = siswas.filter(s => s.jenis_kebutuhan === jenis).length;
            const terbantuJenis = siswas.filter(s => s.jenis_kebutuhan === jenis && s.status_siswa === 'sudah_terbantu').length;
            return {
                jenis,
                total: totalJenis,
                terbantu: terbantuJenis,
                persentase: totalJenis > 0 ? Math.round((terbantuJenis / totalJenis) * 100) : 0
            };
        });

        return { total, terbantu, persentase, byJenis };
    }, [siswas]);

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

            {/* Statistik Donasi */}
            <div className="mb-6">
                <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <Icon icon="mdi:chart-bar" className="w-5 h-5 text-blue-600" />
                    Statistik Donasi
                </h2>
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
                {/* Total Persentase */}
                <div className="bg-white rounded-xl shadow p-5">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                            <Icon icon="mdi:chart-pie" className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                            <p className="text-xs text-gray-500">Total Terbantu</p>
                            <p className="text-lg font-bold text-gray-800">{stats.persentase}%</p>
                        </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                            className="bg-blue-600 h-2 rounded-full transition-all" 
                            style={{ width: `${stats.persentase}%` }}
                        />
                    </div>
                    <p className="text-xs text-gray-500 mt-2">{stats.terbantu} dari {stats.total} siswa</p>
                </div>

                {/* Per Jenis Kebutuhan */}
                {stats.byJenis.map((item) => {
                    const iconMap = {
                        'Biaya SPP': 'mdi:cash',
                        'Buku': 'mdi:book-open-variant',
                        'Seragam': 'mdi:tshirt-crew',
                        'ATK': 'mdi:pencil'
                    };
                    const colorMap = {
                        'Biaya SPP': { bg: 'bg-green-100', text: 'text-green-600', bar: 'bg-green-500' },
                        'Buku': { bg: 'bg-purple-100', text: 'text-purple-600', bar: 'bg-purple-500' },
                        'Seragam': { bg: 'bg-orange-100', text: 'text-orange-600', bar: 'bg-orange-500' },
                        'ATK': { bg: 'bg-pink-100', text: 'text-pink-600', bar: 'bg-pink-500' }
                    };
                    const colors = colorMap[item.jenis] || { bg: 'bg-gray-100', text: 'text-gray-600', bar: 'bg-gray-500' };

                    return (
                        <div key={item.jenis} className="bg-white rounded-xl shadow p-5">
                            <div className="flex items-center gap-3 mb-3">
                                <div className={`w-10 h-10 ${colors.bg} rounded-lg flex items-center justify-center`}>
                                    <Icon icon={iconMap[item.jenis]} className={`w-5 h-5 ${colors.text}`} />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500">{item.jenis}</p>
                                    <p className="text-lg font-bold text-gray-800">{item.persentase}%</p>
                                </div>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div 
                                    className={`${colors.bar} h-2 rounded-full transition-all`}
                                    style={{ width: `${item.persentase}%` }}
                                />
                            </div>
                            <p className="text-xs text-gray-500 mt-2">{item.terbantu} dari {item.total} siswa</p>
                        </div>
                    );
                })}
                </div>
            </div>

            <div className="bg-white rounded-xl shadow p-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
                    <h2 className="text-lg font-semibold text-gray-800">Daftar Siswa</h2>
                    <div className="relative">
                        <Icon icon="mdi:magnify" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Cari nama, kelas, jenjang..."
                            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 w-full sm:w-64"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="bg-gray-50 text-left">
                                <th className="px-4 py-3 font-medium text-gray-600 w-12">No</th>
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
                            {filteredSiswas.map((siswa, index) => (
                                <tr key={siswa.id} className="hover:bg-gray-50">
                                    <td className="px-4 py-3 text-gray-500">{index + 1}</td>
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
                            {filteredSiswas.length === 0 && (
                                <tr>
                                    <td colSpan={8} className="px-4 py-6 text-center text-gray-400">
                                        {search ? 'Tidak ada siswa yang cocok dengan pencarian' : 'Belum ada data siswa'}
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
