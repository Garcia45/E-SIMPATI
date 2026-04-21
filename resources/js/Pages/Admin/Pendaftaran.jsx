import { Head, router, usePage } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { useEffect } from 'react';
import Swal from 'sweetalert2';
import { Icon } from '@iconify/react';

const statusBadge = {
    pending: 'bg-yellow-100 text-yellow-800 border border-yellow-200',
    disetujui: 'bg-green-100 text-green-800 border border-green-200',
    ditolak: 'bg-red-100 text-red-800 border border-red-200',
};

const statusLabel = {
    pending: 'Pending',
    disetujui: 'Disetujui',
    ditolak: 'Ditolak',
};

const filterOptions = [
    { value: 'semua', label: 'Semua', icon: 'mdi:format-list-bulleted' },
    { value: 'pending', label: 'Pending', icon: 'mdi:clock-outline' },
    { value: 'disetujui', label: 'Disetujui', icon: 'mdi:check-circle' },
    { value: 'ditolak', label: 'Ditolak', icon: 'mdi:close-circle' },
];

export default function Pendaftaran({ pendaftaran, filterStatus }) {
    const { flash } = usePage().props;

    // Show SweetAlert for flash messages
    useEffect(() => {
        if (flash?.success) {
            Swal.fire({
                icon: 'success',
                title: 'Berhasil!',
                text: flash.success,
                confirmButtonColor: '#4F46E5',
                timer: 3000,
                timerProgressBar: true,
            });
        }
        if (flash?.error) {
            Swal.fire({
                icon: 'error',
                title: 'Gagal!',
                text: flash.error,
                confirmButtonColor: '#4F46E5',
            });
        }
    }, [flash]);

    const handleFilter = (status) => {
        router.get(route('admin.pendaftaran'), { status }, { preserveState: true });
    };

    const handleApprove = (item) => {
        Swal.fire({
            title: 'Setujui Pendaftaran?',
            html: `
                <div class="text-left">
                    <p class="mb-2">Anda akan menyetujui pendaftaran:</p>
                    <div class="bg-gray-50 p-3 rounded-lg">
                        <p class="font-semibold">${item.nama_sekolah}</p>
                        <p class="text-sm text-gray-600">${item.kota_sekolah}</p>
                    </div>
                </div>
            `,
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#10B981',
            cancelButtonColor: '#6B7280',
            confirmButtonText: 'Ya, Setujui',
            cancelButtonText: 'Batal',
        }).then((result) => {
            if (result.isConfirmed) {
                router.put(route('admin.pendaftaran.approve', item.id));
            }
        });
    };

    const handleReject = (item) => {
        Swal.fire({
            title: 'Tolak Pendaftaran?',
            html: `
                <div class="text-left">
                    <p class="mb-2">Anda akan menolak pendaftaran:</p>
                    <div class="bg-gray-50 p-3 rounded-lg">
                        <p class="font-semibold">${item.nama_sekolah}</p>
                        <p class="text-sm text-gray-600">${item.kota_sekolah}</p>
                    </div>
                </div>
            `,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#EF4444',
            cancelButtonColor: '#6B7280',
            confirmButtonText: 'Ya, Tolak',
            cancelButtonText: 'Batal',
        }).then((result) => {
            if (result.isConfirmed) {
                router.put(route('admin.pendaftaran.reject', item.id));
            }
        });
    };

    const pendingCount = pendaftaran.filter(p => p.status_akun === 'pending').length;

    return (
        <AdminLayout>
            <Head title="Pendaftaran Sekolah" />

            {/* Page Header */}
            <section className="mb-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Pendaftaran Sekolah</h1>
                        <p className="text-gray-500 mt-1">Kelola pendaftaran sekolah yang masuk</p>
                    </div>
                    {pendingCount > 0 && (
                        <div className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-lg border border-yellow-200">
                            <span className="font-semibold">{pendingCount}</span> pendaftaran menunggu persetujuan
                        </div>
                    )}
                </div>
            </section>

            {/* Filter Section */}
            <section className="mb-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
                    <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-medium text-gray-600 mr-2">Filter:</span>
                        {filterOptions.map((opt) => (
                            <button
                                key={opt.value}
                                onClick={() => handleFilter(opt.value)}
                                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                                    filterStatus === opt.value
                                        ? 'bg-indigo-600 text-white shadow-md'
                                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                            >
                                <Icon icon={opt.icon} className="w-4 h-4" />
                                {opt.label}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Table Section */}
            <section>
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-100">
                        <h2 className="text-lg font-semibold text-gray-800">Daftar Pendaftaran</h2>
                        <p className="text-sm text-gray-500 mt-0.5">
                            Menampilkan {pendaftaran.length} pendaftaran
                            {filterStatus !== 'semua' && ` dengan status ${statusLabel[filterStatus] || filterStatus}`}
                        </p>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-gray-50">
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                        Nama Sekolah
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                        Kota
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                        No. Telepon
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                        Email
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                        Status
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {pendaftaran.map((item) => (
                                    <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4">
                                            <span className="font-medium text-gray-900">{item.nama_sekolah}</span>
                                        </td>
                                        <td className="px-6 py-4 text-gray-600">{item.kota_sekolah}</td>
                                        <td className="px-6 py-4 text-gray-600">{item.no_telepon_sekolah}</td>
                                        <td className="px-6 py-4 text-gray-600">{item.user?.email}</td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${statusBadge[item.status_akun]}`}>
                                                {statusLabel[item.status_akun]}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            {item.status_akun === 'pending' ? (
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => handleApprove(item)}
                                                        className="inline-flex items-center gap-1 px-3 py-1.5 bg-green-600 text-white text-xs font-medium rounded-lg hover:bg-green-700 transition-colors shadow-sm"
                                                    >
                                                        <Icon icon="mdi:check" className="w-3.5 h-3.5" />
                                                        Setujui
                                                    </button>
                                                    <button
                                                        onClick={() => handleReject(item)}
                                                        className="inline-flex items-center gap-1 px-3 py-1.5 bg-red-600 text-white text-xs font-medium rounded-lg hover:bg-red-700 transition-colors shadow-sm"
                                                    >
                                                        <Icon icon="mdi:close" className="w-3.5 h-3.5" />
                                                        Tolak
                                                    </button>
                                                </div>
                                            ) : (
                                                <span className="text-gray-400 text-sm">-</span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                                {pendaftaran.length === 0 && (
                                    <tr>
                                        <td colSpan={6} className="px-6 py-12 text-center">
                                            <div className="flex flex-col items-center">
                                                <Icon icon="mdi:file-document-outline" className="w-12 h-12 text-gray-300 mb-3" />
                                                <p className="text-gray-500 font-medium">Tidak ada data pendaftaran</p>
                                                <p className="text-gray-400 text-sm mt-1">
                                                    {filterStatus !== 'semua' 
                                                        ? `Tidak ada pendaftaran dengan status "${statusLabel[filterStatus] || filterStatus}"`
                                                        : 'Belum ada pendaftaran sekolah yang masuk'}
                                                </p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>
        </AdminLayout>
    );
}
