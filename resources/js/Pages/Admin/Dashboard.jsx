import { Head, Link } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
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

export default function Dashboard({ stats, pendaftaranTerbaru }) {
    const formatRupiah = (amount) =>
        new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount);

    return (
        <AdminLayout>
            <Head title="Dashboard Admin" />

            {/* Page Header */}
            <section className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-gray-500 mt-1">Ringkasan data dan statistik E-SIMPATI</p>
            </section>

            {/* Statistics Cards */}
            <section className="mb-8">
                <h2 className="text-lg font-semibold text-gray-800 mb-4">Statistik Umum</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatCard 
                        title="Total Siswa" 
                        value={stats.total_siswa} 
                        icon="mdi:account-school"
                        color="blue" 
                    />
                    <StatCard 
                        title="Siswa Terbantu" 
                        value={stats.total_terbantu} 
                        icon="mdi:heart"
                        color="green" 
                    />
                    <StatCard 
                        title="Donatur Aktif" 
                        value={stats.donatur_aktif} 
                        icon="mdi:account-group"
                        color="purple" 
                    />
                    <StatCard 
                        title="Total Donasi" 
                        value={formatRupiah(stats.total_donasi)} 
                        icon="mdi:cash-multiple"
                        color="orange" 
                    />
                </div>
            </section>

            {/* Recent Registrations */}
            <section>
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                        <div>
                            <h2 className="text-lg font-semibold text-gray-800">Pendaftaran Sekolah Terbaru</h2>
                            <p className="text-sm text-gray-500 mt-0.5">5 pendaftaran terakhir yang masuk</p>
                        </div>
                        <Link 
                            href={route('admin.pendaftaran')} 
                            className="inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors"
                        >
                            Lihat Semua
                            <Icon icon="mdi:chevron-right" className="w-4 h-4" />
                        </Link>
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
                                        Email
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                        Status
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {pendaftaranTerbaru.map((item) => (
                                    <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4">
                                            <span className="font-medium text-gray-900">{item.nama_sekolah}</span>
                                        </td>
                                        <td className="px-6 py-4 text-gray-600">{item.kota_sekolah}</td>
                                        <td className="px-6 py-4 text-gray-600">{item.user?.email}</td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${statusBadge[item.status_akun]}`}>
                                                {statusLabel[item.status_akun]}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                                {pendaftaranTerbaru.length === 0 && (
                                    <tr>
                                        <td colSpan={4} className="px-6 py-12 text-center">
                                            <div className="flex flex-col items-center">
                                                <Icon icon="mdi:school-outline" className="w-12 h-12 text-gray-300 mb-3" />
                                                <p className="text-gray-500 font-medium">Belum ada pendaftaran</p>
                                                <p className="text-gray-400 text-sm mt-1">Pendaftaran sekolah baru akan muncul di sini</p>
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
