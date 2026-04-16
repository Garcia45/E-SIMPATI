import { Link, router, usePage } from '@inertiajs/react';

export default function DonaturLayout({ children }) {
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
                            <span className="text-xl font-bold">E-SIMPATI Donatur</span>
                            <div className="flex space-x-4">
                                <Link
                                    href={route('donatur.dashboard')}
                                    className="px-3 py-2 rounded-md text-sm font-medium hover:bg-blue-600 transition"
                                >
                                    Daftar Siswa
                                </Link>
                                <Link
                                    href={route('donatur.riwayat')}
                                    className="px-3 py-2 rounded-md text-sm font-medium hover:bg-blue-600 transition"
                                >
                                    Riwayat Donasi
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
