import { Head, router, usePage } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { useState, useMemo, useEffect } from 'react';
import Swal from 'sweetalert2';
import { Icon } from '@iconify/react';

function StatCard({ title, value, icon, color }) {
    const colorClasses = {
        blue: 'from-blue-500 to-blue-600',
        green: 'from-green-500 to-green-600',
        purple: 'from-purple-500 to-purple-600',
        orange: 'from-orange-500 to-orange-600',
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
            <div className="p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-gray-500">{title}</p>
                        <p className="text-2xl font-bold text-gray-900 mt-2">{value}</p>
                    </div>
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colorClasses[color]} flex items-center justify-center shadow-lg`}>
                        <Icon icon={icon} className="w-6 h-6 text-white" />
                    </div>
                </div>
            </div>
        </div>
    );
}

const peranBadge = {
    admin: 'bg-blue-100 text-blue-800 border border-blue-200',
    sekolah: 'bg-green-100 text-green-800 border border-green-200',
    donatur: 'bg-yellow-100 text-yellow-800 border border-yellow-200',
};

const statusAkunBadge = {
    disetujui: 'bg-green-100 text-green-800 border border-green-200',
    pending: 'bg-yellow-100 text-yellow-800 border border-yellow-200',
    ditolak: 'bg-red-100 text-red-800 border border-red-200',
};

const tabs = [
    { key: 'Semua Akun', icon: 'mdi:account-multiple' },
    { key: 'Akun Sekolah', icon: 'mdi:school' },
    { key: 'Akun Donatur', icon: 'mdi:heart' },
    { key: 'Akun Admin', icon: 'mdi:shield-account' },
];
const filterSekolahOptions = ['Semua Status', 'Aktif', 'Tidak Aktif', 'Pending'];

export default function Akun({ users, sekolahs, donaturs, admins, stats }) {
    const { flash, auth } = usePage().props;
    const [activeTab, setActiveTab] = useState('Semua Akun');
    const [filterSekolah, setFilterSekolah] = useState('Semua Status');
    const [searchDonatur, setSearchDonatur] = useState('');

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

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        });
    };

    const getStatusAktif = (user) => {
        if (user.peran === 'sekolah' && user.sekolah) {
            return user.sekolah.status_akun === 'disetujui';
        }
        return true;
    };

    const handleNonaktifkan = (sekolah) => {
        Swal.fire({
            title: 'Nonaktifkan Akun?',
            html: `
                <div class="text-left">
                    <p class="mb-2">Anda akan menonaktifkan akun:</p>
                    <div class="bg-gray-50 p-3 rounded-lg">
                        <p class="font-semibold">${sekolah.nama_sekolah}</p>
                        <p class="text-sm text-gray-600">${sekolah.kota_sekolah}</p>
                    </div>
                </div>
            `,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#EF4444',
            cancelButtonColor: '#6B7280',
            confirmButtonText: 'Ya, Nonaktifkan',
            cancelButtonText: 'Batal',
        }).then((result) => {
            if (result.isConfirmed) {
                router.put(route('admin.akun.sekolah.nonaktifkan', sekolah.id));
            }
        });
    };

    const handleAktifkan = (sekolah) => {
        Swal.fire({
            title: 'Aktifkan Akun?',
            html: `
                <div class="text-left">
                    <p class="mb-2">Anda akan mengaktifkan kembali akun:</p>
                    <div class="bg-gray-50 p-3 rounded-lg">
                        <p class="font-semibold">${sekolah.nama_sekolah}</p>
                        <p class="text-sm text-gray-600">${sekolah.kota_sekolah}</p>
                    </div>
                </div>
            `,
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#10B981',
            cancelButtonColor: '#6B7280',
            confirmButtonText: 'Ya, Aktifkan',
            cancelButtonText: 'Batal',
        }).then((result) => {
            if (result.isConfirmed) {
                router.put(route('admin.akun.sekolah.aktifkan', sekolah.id));
            }
        });
    };

    const handleSetujui = (sekolah) => {
        Swal.fire({
            title: 'Setujui Akun?',
            html: `
                <div class="text-left">
                    <p class="mb-2">Anda akan menyetujui akun:</p>
                    <div class="bg-gray-50 p-3 rounded-lg">
                        <p class="font-semibold">${sekolah.nama_sekolah}</p>
                        <p class="text-sm text-gray-600">${sekolah.kota_sekolah}</p>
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
                router.put(route('admin.pendaftaran.approve', sekolah.id));
            }
        });
    };

    const handleTolak = (sekolah) => {
        Swal.fire({
            title: 'Tolak Akun?',
            html: `
                <div class="text-left">
                    <p class="mb-2">Anda akan menolak akun:</p>
                    <div class="bg-gray-50 p-3 rounded-lg">
                        <p class="font-semibold">${sekolah.nama_sekolah}</p>
                        <p class="text-sm text-gray-600">${sekolah.kota_sekolah}</p>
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
                router.put(route('admin.pendaftaran.reject', sekolah.id));
            }
        });
    };

    const filteredSekolahs = useMemo(() => {
        if (filterSekolah === 'Semua Status') return sekolahs;
        if (filterSekolah === 'Aktif') return sekolahs.filter((s) => s.status_akun === 'disetujui');
        if (filterSekolah === 'Tidak Aktif') return sekolahs.filter((s) => s.status_akun === 'ditolak');
        if (filterSekolah === 'Pending') return sekolahs.filter((s) => s.status_akun === 'pending');
        return sekolahs;
    }, [sekolahs, filterSekolah]);

    const filteredDonaturs = useMemo(() => {
        if (!searchDonatur.trim()) return donaturs;
        const search = searchDonatur.toLowerCase();
        return donaturs.filter(
            (d) => d.nama_user.toLowerCase().includes(search) || d.email.toLowerCase().includes(search)
        );
    }, [donaturs, searchDonatur]);

    return (
        <AdminLayout>
            <Head title="Manajemen Akun" />

            {/* Page Header */}
            <section className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">Manajemen Akun</h1>
                <p className="text-gray-500 mt-1">Kelola semua akun pengguna dalam sistem</p>
            </section>

            {/* Statistics Cards */}
            <section className="mb-8">
                <h2 className="text-lg font-semibold text-gray-800 mb-4">Statistik Akun</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatCard title="Total Akun" value={stats.total_akun} icon="mdi:account-multiple" color="blue" />
                    <StatCard title="Sekolah Aktif" value={stats.sekolah_aktif} icon="mdi:school" color="green" />
                    <StatCard title="Total Donatur" value={stats.total_donatur} icon="mdi:heart" color="purple" />
                    <StatCard title="Akun Pending" value={stats.akun_pending} icon="mdi:clock-outline" color="orange" />
                </div>
            </section>

            {/* Tabs Section */}
            <section>
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    {/* Tab Navigation */}
                    <div className="px-6 py-4 border-b border-gray-100">
                        <div className="flex gap-2 flex-wrap">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.key}
                                    onClick={() => setActiveTab(tab.key)}
                                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                                        activeTab === tab.key
                                            ? 'bg-indigo-600 text-white shadow-md'
                                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                    }`}
                                >
                                    <Icon icon={tab.icon} className="w-4 h-4" />
                                    {tab.key}
                                </button>
                            ))}
                        </div>
                    </div>

                {activeTab === 'Semua Akun' && (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="bg-gray-50 text-left">
                                    <th className="px-4 py-3 font-medium text-gray-600">Nama</th>
                                    <th className="px-4 py-3 font-medium text-gray-600">Email</th>
                                    <th className="px-4 py-3 font-medium text-gray-600">No. Telepon</th>
                                    <th className="px-4 py-3 font-medium text-gray-600">Peran</th>
                                    <th className="px-4 py-3 font-medium text-gray-600">Status</th>
                                    <th className="px-4 py-3 font-medium text-gray-600">Tanggal Daftar</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {users.map((user) => (
                                    <tr key={user.id} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 font-medium">{user.nama_user}</td>
                                        <td className="px-4 py-3 text-gray-600">{user.email}</td>
                                        <td className="px-4 py-3 text-gray-600">{user.no_telepon || '-'}</td>
                                        <td className="px-4 py-3">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${peranBadge[user.peran]}`}>
                                                {user.peran}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3">
                                            <span
                                                className={`px-2 py-1 rounded-full text-xs font-medium ${
                                                    getStatusAktif(user)
                                                        ? 'bg-green-100 text-green-800'
                                                        : 'bg-red-100 text-red-800'
                                                }`}
                                            >
                                                {getStatusAktif(user) ? 'Aktif' : 'Tidak Aktif'}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-gray-600">{formatDate(user.created_at)}</td>
                                    </tr>
                                ))}
                                {users.length === 0 && (
                                    <tr>
                                        <td colSpan={6} className="px-4 py-6 text-center text-gray-400">
                                            Tidak ada data akun
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}

                {activeTab === 'Akun Sekolah' && (
                    <>
                        <div className="mb-4">
                            <select
                                value={filterSekolah}
                                onChange={(e) => setFilterSekolah(e.target.value)}
                                className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            >
                                {filterSekolahOptions.map((opt) => (
                                    <option key={opt} value={opt}>
                                        {opt}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="bg-gray-50 text-left">
                                        <th className="px-4 py-3 font-medium text-gray-600">Nama Sekolah</th>
                                        <th className="px-4 py-3 font-medium text-gray-600">Kota</th>
                                        <th className="px-4 py-3 font-medium text-gray-600">Email</th>
                                        <th className="px-4 py-3 font-medium text-gray-600">No. Telepon</th>
                                        <th className="px-4 py-3 font-medium text-gray-600">Status</th>
                                        <th className="px-4 py-3 font-medium text-gray-600">Tanggal Daftar</th>
                                        <th className="px-4 py-3 font-medium text-gray-600">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {filteredSekolahs.map((sekolah) => (
                                        <tr key={sekolah.id} className="hover:bg-gray-50">
                                            <td className="px-4 py-3 font-medium">{sekolah.nama_sekolah}</td>
                                            <td className="px-4 py-3 text-gray-600">{sekolah.kota_sekolah}</td>
                                            <td className="px-4 py-3 text-gray-600">{sekolah.user?.email}</td>
                                            <td className="px-4 py-3 text-gray-600">{sekolah.no_telepon_sekolah}</td>
                                            <td className="px-4 py-3">
                                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusAkunBadge[sekolah.status_akun]}`}>
                                                    {sekolah.status_akun === 'disetujui' ? 'Disetujui' : sekolah.status_akun === 'pending' ? 'Pending' : 'Ditolak'}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3 text-gray-600">{formatDate(sekolah.created_at)}</td>
                                            <td className="px-6 py-4">
                                                {sekolah.status_akun === 'disetujui' && (
                                                    <button
                                                        onClick={() => handleNonaktifkan(sekolah)}
                                                        className="inline-flex items-center gap-1 px-3 py-1.5 bg-red-600 text-white text-xs font-medium rounded-lg hover:bg-red-700 transition-colors shadow-sm"
                                                    >
                                                        Nonaktifkan
                                                    </button>
                                                )}
                                                {sekolah.status_akun === 'ditolak' && (
                                                    <button
                                                        onClick={() => handleAktifkan(sekolah)}
                                                        className="inline-flex items-center gap-1 px-3 py-1.5 bg-green-600 text-white text-xs font-medium rounded-lg hover:bg-green-700 transition-colors shadow-sm"
                                                    >
                                                        Aktifkan
                                                    </button>
                                                )}
                                                {sekolah.status_akun === 'pending' && (
                                                    <div className="flex gap-2">
                                                        <button
                                                            onClick={() => handleSetujui(sekolah)}
                                                            className="inline-flex items-center gap-1 px-3 py-1.5 bg-green-600 text-white text-xs font-medium rounded-lg hover:bg-green-700 transition-colors shadow-sm"
                                                        >
                                                            Setujui
                                                        </button>
                                                        <button
                                                            onClick={() => handleTolak(sekolah)}
                                                            className="inline-flex items-center gap-1 px-3 py-1.5 bg-red-600 text-white text-xs font-medium rounded-lg hover:bg-red-700 transition-colors shadow-sm"
                                                        >
                                                            Tolak
                                                        </button>
                                                    </div>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                    {filteredSekolahs.length === 0 && (
                                        <tr>
                                            <td colSpan={7} className="px-4 py-6 text-center text-gray-400">
                                                Tidak ada data sekolah
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}

                {activeTab === 'Akun Donatur' && (
                    <>
                        <div className="mb-4">
                            <input
                                type="text"
                                placeholder="Cari nama atau email..."
                                value={searchDonatur}
                                onChange={(e) => setSearchDonatur(e.target.value)}
                                className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 w-64"
                            />
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="bg-gray-50 text-left">
                                        <th className="px-4 py-3 font-medium text-gray-600">Nama Donatur</th>
                                        <th className="px-4 py-3 font-medium text-gray-600">Email</th>
                                        <th className="px-4 py-3 font-medium text-gray-600">No. Telepon</th>
                                        <th className="px-4 py-3 font-medium text-gray-600">Tanggal Daftar</th>
                                        <th className="px-4 py-3 font-medium text-gray-600">Total Donasi Berhasil</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {filteredDonaturs.map((donatur) => (
                                        <tr key={donatur.id} className="hover:bg-gray-50">
                                            <td className="px-4 py-3 font-medium">{donatur.nama_user}</td>
                                            <td className="px-4 py-3 text-gray-600">{donatur.email}</td>
                                            <td className="px-4 py-3 text-gray-600">{donatur.no_telepon || '-'}</td>
                                            <td className="px-4 py-3 text-gray-600">{formatDate(donatur.created_at)}</td>
                                            <td className="px-4 py-3 text-gray-600">{donatur.donasis_count}</td>
                                        </tr>
                                    ))}
                                    {filteredDonaturs.length === 0 && (
                                        <tr>
                                            <td colSpan={5} className="px-4 py-6 text-center text-gray-400">
                                                Tidak ada data donatur
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}

                {activeTab === 'Akun Admin' && (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="bg-gray-50 text-left">
                                    <th className="px-4 py-3 font-medium text-gray-600">Nama</th>
                                    <th className="px-4 py-3 font-medium text-gray-600">Email</th>
                                    <th className="px-4 py-3 font-medium text-gray-600">Tanggal Daftar</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {admins.map((admin) => (
                                    <tr key={admin.id} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 font-medium">
                                            {admin.nama_user}
                                            {auth?.user?.id === admin.id && (
                                                <span className="ml-2 px-2 py-0.5 bg-indigo-100 text-indigo-800 text-xs rounded-full font-medium">
                                                    ANDA
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-4 py-3 text-gray-600">{admin.email}</td>
                                        <td className="px-4 py-3 text-gray-600">{formatDate(admin.created_at)}</td>
                                    </tr>
                                ))}
                                {admins.length === 0 && (
                                    <tr>
                                        <td colSpan={3} className="px-4 py-6 text-center text-gray-400">
                                            Tidak ada data admin
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
                </div>
            </section>
        </AdminLayout>
    );
}
