import { Head, Link } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

function StatCard({ title, value, color }) {
    const colors = {
        blue: 'bg-blue-500',
        green: 'bg-green-500',
        purple: 'bg-purple-500',
        orange: 'bg-orange-500',
    };

    return (
        <div className="bg-white rounded-xl shadow p-6">
            <div className={`inline-flex items-center justify-center w-12 h-12 ${colors[color]} rounded-lg mb-3`}>
                <div className="w-6 h-6 bg-white opacity-80 rounded" />
            </div>
            <p className="text-sm text-gray-500">{title}</p>
            <p className="text-2xl font-bold text-gray-800 mt-1">{value}</p>
        </div>
    );
}

const statusBadge = {
    pending: 'bg-yellow-100 text-yellow-800',
    disetujui: 'bg-green-100 text-green-800',
    ditolak: 'bg-red-100 text-red-800',
};

export default function Dashboard({ stats, pendaftaranTerbaru }) {
    const formatRupiah = (amount) =>
        new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount);

    return (
        <AdminLayout>
            <Head title="Dashboard Admin" />

            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Dashboard Admin</h1>
                <p className="text-gray-500 text-sm mt-1">Ringkasan data E-SIMPATI</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard title="Total Siswa" value={stats.total_siswa} color="blue" />
                <StatCard title="Siswa Terbantu" value={stats.total_terbantu} color="green" />
                <StatCard title="Donatur Aktif" value={stats.donatur_aktif} color="purple" />
                <StatCard title="Total Donasi" value={formatRupiah(stats.total_donasi)} color="orange" />
            </div>

            <div className="bg-white rounded-xl shadow p-6">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold text-gray-800">Pendaftaran Sekolah Terbaru</h2>
                    <Link href={route('admin.pendaftaran')} className="text-sm text-indigo-600 hover:underline">
                        Lihat Semua
                    </Link>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="bg-gray-50 text-left">
                                <th className="px-4 py-3 font-medium text-gray-600">Nama Sekolah</th>
                                <th className="px-4 py-3 font-medium text-gray-600">Kota</th>
                                <th className="px-4 py-3 font-medium text-gray-600">Email</th>
                                <th className="px-4 py-3 font-medium text-gray-600">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {pendaftaranTerbaru.map((item) => (
                                <tr key={item.id} className="hover:bg-gray-50">
                                    <td className="px-4 py-3 font-medium">{item.nama_sekolah}</td>
                                    <td className="px-4 py-3 text-gray-600">{item.kota_sekolah}</td>
                                    <td className="px-4 py-3 text-gray-600">{item.user?.email}</td>
                                    <td className="px-4 py-3">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusBadge[item.status_akun]}`}>
                                            {item.status_akun}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                            {pendaftaranTerbaru.length === 0 && (
                                <tr>
                                    <td colSpan={4} className="px-4 py-6 text-center text-gray-400">
                                        Belum ada pendaftaran
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </AdminLayout>
    );
}
