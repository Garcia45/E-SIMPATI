import { Link, router, usePage } from '@inertiajs/react';

export default function AdminLayout({ children }) {
    const { auth } = usePage().props;

    const handleLogout = (e) => {
        e.preventDefault();
        router.post(route('logout'));
    };

    return (
        <div className="min-h-screen bg-gray-100">
            <nav className="bg-indigo-700 text-white shadow-md">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center space-x-8">
                            <span className="text-xl font-bold">E-SIMPATI Admin</span>
                            <div className="flex space-x-4">
                                <Link
                                    href={route('admin.dashboard')}
                                    className="px-3 py-2 rounded-md text-sm font-medium hover:bg-indigo-600 transition"
                                >
                                    Dashboard
                                </Link>
                                <Link
                                    href={route('admin.pendaftaran')}
                                    className="px-3 py-2 rounded-md text-sm font-medium hover:bg-indigo-600 transition"
                                >
                                    Pendaftaran Sekolah
                                </Link>
                                <Link
                                    href={route('admin.akun')}
                                    className="px-3 py-2 rounded-md text-sm font-medium hover:bg-indigo-600 transition"
                                >
                                    Manajemen Akun
                                </Link>
                            </div>
                        </div>
                        <div className="flex items-center space-x-4">
                            <span className="text-sm">{auth?.user?.nama_user}</span>
                            <button
                                onClick={handleLogout}
                                className="px-3 py-2 rounded-md text-sm font-medium bg-indigo-800 hover:bg-indigo-900 transition"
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
