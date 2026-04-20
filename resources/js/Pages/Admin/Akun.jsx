import { Head, router, usePage } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { useState, useMemo } from 'react';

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

const peranBadge = {
    admin: 'bg-blue-100 text-blue-800',
    sekolah: 'bg-green-100 text-green-800',
    donatur: 'bg-yellow-100 text-yellow-800',
};

const statusAkunBadge = {
    disetujui: 'bg-green-100 text-green-800',
    pending: 'bg-yellow-100 text-yellow-800',
    ditolak: 'bg-red-100 text-red-800',
};

const tabs = ['Semua Akun', 'Akun Sekolah', 'Akun Donatur', 'Akun Admin'];
const filterSekolahOptions = ['Semua Status', 'Aktif', 'Tidak Aktif', 'Pending'];

export default function Akun({ users, sekolahs, donaturs, admins, stats }) {
    const { flash, auth } = usePage().props;
    const [activeTab, setActiveTab] = useState('Semua Akun');
    const [filterSekolah, setFilterSekolah] = useState('Semua Status');
    const [searchDonatur, setSearchDonatur] = useState('');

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

    const handleNonaktifkan = (id) => {
        if (confirm('Nonaktifkan akun sekolah ini?')) {
            router.put(route('admin.akun.sekolah.nonaktifkan', id));
        }
    };

    const handleAktifkan = (id) => {
        if (confirm('Aktifkan akun sekolah ini?')) {
            router.put(route('admin.akun.sekolah.aktifkan', id));
        }
    };

    const handleSetujui = (id) => {
        if (confirm('Setujui akun sekolah ini?')) {
            router.put(route('admin.pendaftaran.approve', id));
        }
    };

    const handleTolak = (id) => {
        if (confirm('Tolak akun sekolah ini?')) {
            router.put(route('admin.pendaftaran.reject', id));
        }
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

            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Manajemen Akun</h1>
                <p className="text-gray-500 text-sm mt-1">Kelola semua akun pengguna dalam sistem</p>
            </div>

            {flash?.success && (
                <div className="mb-4 p-3 bg-green-50 border border-green-200 text-green-700 rounded-lg text-sm">
                    {flash.success}
                </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard title="Total Akun" value={stats.total_akun} color="blue" />
                <StatCard title="Akun Sekolah Aktif" value={stats.sekolah_aktif} color="green" />
                <StatCard title="Akun Donatur" value={stats.total_donatur} color="purple" />
                <StatCard title="Akun Pending" value={stats.akun_pending} color="orange" />
            </div>

            <div className="bg-white rounded-xl shadow p-6">
                <div className="flex gap-2 mb-6 border-b border-gray-200 pb-4">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                                activeTab === tab
                                    ? 'bg-indigo-600 text-white'
                                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                        >
                            {tab}
                        </button>
                    ))}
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
                                            <td className="px-4 py-3">
                                                {sekolah.status_akun === 'disetujui' && (
                                                    <button
                                                        onClick={() => handleNonaktifkan(sekolah.id)}
                                                        className="px-3 py-1 bg-red-600 text-white text-xs rounded-lg hover:bg-red-700 transition"
                                                    >
                                                        Nonaktifkan
                                                    </button>
                                                )}
                                                {sekolah.status_akun === 'ditolak' && (
                                                    <button
                                                        onClick={() => handleAktifkan(sekolah.id)}
                                                        className="px-3 py-1 bg-green-600 text-white text-xs rounded-lg hover:bg-green-700 transition"
                                                    >
                                                        Aktifkan
                                                    </button>
                                                )}
                                                {sekolah.status_akun === 'pending' && (
                                                    <div className="flex gap-2">
                                                        <button
                                                            onClick={() => handleSetujui(sekolah.id)}
                                                            className="px-3 py-1 bg-green-600 text-white text-xs rounded-lg hover:bg-green-700 transition"
                                                        >
                                                            Setujui
                                                        </button>
                                                        <button
                                                            onClick={() => handleTolak(sekolah.id)}
                                                            className="px-3 py-1 bg-red-600 text-white text-xs rounded-lg hover:bg-red-700 transition"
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
        </AdminLayout>
    );
}
