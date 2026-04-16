import { Head, Link, router, usePage } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

const statusBadge = {
    pending: 'bg-yellow-100 text-yellow-800',
    disetujui: 'bg-green-100 text-green-800',
    ditolak: 'bg-red-100 text-red-800',
};

const filterOptions = ['semua', 'pending', 'disetujui', 'ditolak'];

export default function Pendaftaran({ pendaftaran, filterStatus }) {
    const { flash } = usePage().props;

    const handleFilter = (status) => {
        router.get(route('admin.pendaftaran'), { status }, { preserveState: true });
    };

    const handleApprove = (id) => {
        if (confirm('Setujui pendaftaran sekolah ini?')) {
            router.put(route('admin.pendaftaran.approve', id));
        }
    };

    const handleReject = (id) => {
        if (confirm('Tolak pendaftaran sekolah ini?')) {
            router.put(route('admin.pendaftaran.reject', id));
        }
    };

    return (
        <AdminLayout>
            <Head title="Pendaftaran Sekolah" />

            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Pendaftaran Sekolah</h1>
                <p className="text-gray-500 text-sm mt-1">Kelola pendaftaran sekolah yang masuk</p>
            </div>

            {flash?.success && (
                <div className="mb-4 p-3 bg-green-50 border border-green-200 text-green-700 rounded-lg text-sm">
                    {flash.success}
                </div>
            )}

            <div className="bg-white rounded-xl shadow p-6">
                <div className="flex gap-2 mb-6">
                    {filterOptions.map((opt) => (
                        <button
                            key={opt}
                            onClick={() => handleFilter(opt)}
                            className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
                                filterStatus === opt
                                    ? 'bg-indigo-600 text-white'
                                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                        >
                            {opt.charAt(0).toUpperCase() + opt.slice(1)}
                        </button>
                    ))}
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="bg-gray-50 text-left">
                                <th className="px-4 py-3 font-medium text-gray-600">Nama Sekolah</th>
                                <th className="px-4 py-3 font-medium text-gray-600">Kota</th>
                                <th className="px-4 py-3 font-medium text-gray-600">No. Telepon</th>
                                <th className="px-4 py-3 font-medium text-gray-600">Email</th>
                                <th className="px-4 py-3 font-medium text-gray-600">Status</th>
                                <th className="px-4 py-3 font-medium text-gray-600">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {pendaftaran.map((item) => (
                                <tr key={item.id} className="hover:bg-gray-50">
                                    <td className="px-4 py-3 font-medium">{item.nama_sekolah}</td>
                                    <td className="px-4 py-3 text-gray-600">{item.kota_sekolah}</td>
                                    <td className="px-4 py-3 text-gray-600">{item.no_telepon_sekolah}</td>
                                    <td className="px-4 py-3 text-gray-600">{item.user?.email}</td>
                                    <td className="px-4 py-3">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusBadge[item.status_akun]}`}>
                                            {item.status_akun}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3">
                                        {item.status_akun === 'pending' && (
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => handleApprove(item.id)}
                                                    className="px-3 py-1 bg-green-600 text-white text-xs rounded-lg hover:bg-green-700 transition"
                                                >
                                                    Setujui
                                                </button>
                                                <button
                                                    onClick={() => handleReject(item.id)}
                                                    className="px-3 py-1 bg-red-600 text-white text-xs rounded-lg hover:bg-red-700 transition"
                                                >
                                                    Tolak
                                                </button>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            ))}
                            {pendaftaran.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="px-4 py-6 text-center text-gray-400">
                                        Tidak ada data pendaftaran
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
