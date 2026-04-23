import { Link, router, usePage } from '@inertiajs/react';
import { Icon } from '@iconify/react';

export default function SekolahLayout({ children }) {
    const { auth } = usePage().props;

    const handleLogout = (e) => {
        e.preventDefault();
        router.post(route('logout'));
    };

    return (
        <div className="min-h-screen bg-gray-100">
            <nav className="bg-blue-700 text-white shadow-md">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center space-x-8">
                            <span className="text-xl font-bold flex items-center gap-2">
                                <Icon icon="mdi:town-hall" className="w-6 h-6" />
                                E-SIMPATI Sekolah
                            </span>
                            <div className="flex space-x-4">
                                <Link
                                    href={route('sekolah.dashboard')}
                                    className="px-3 py-2 rounded-md text-sm font-medium hover:bg-blue-600 transition"
                                >
                                    Dashboard
                                </Link>
                                <Link
                                    href={route('sekolah.siswa.create')}
                                    className="px-3 py-2 rounded-md text-sm font-medium hover:bg-blue-600 transition"
                                >
                                    Tambah Siswa
                                </Link>
                            </div>
                        </div>
                        <div className="flex items-center space-x-4">
                            <span className="text-sm">{auth?.user?.nama_user}</span>
                            <button
                                onClick={handleLogout}
                                className="px-3 py-2 rounded-md text-sm font-medium bg-blue-800 hover:bg-blue-900 transition"
                            >
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </nav>
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {children}
            </main>
        </div>
    );
}
