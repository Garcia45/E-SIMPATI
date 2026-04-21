import { Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import Swal from 'sweetalert2';
import { Icon } from '@iconify/react';

export default function AdminLayout({ children }) {
    const { auth } = usePage().props;
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
    const currentPath = usePage().url;

    const handleLogout = (e) => {
        e.preventDefault();
        Swal.fire({
            title: 'Logout',
            text: 'Apakah Anda yakin ingin keluar?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#4F46E5',
            cancelButtonColor: '#6B7280',
            confirmButtonText: 'Ya, Logout',
            cancelButtonText: 'Batal',
        }).then((result) => {
            if (result.isConfirmed) {
                router.post(route('logout'));
            }
        });
    };

    const menuItems = [
        {
            name: 'Dashboard',
            href: route('admin.dashboard'),
            icon: 'mdi:view-dashboard',
            active: currentPath === '/admin/dashboard',
        },
        {
            name: 'Pendaftaran Sekolah',
            href: route('admin.pendaftaran'),
            icon: 'mdi:school',
            active: currentPath.startsWith('/admin/pendaftaran'),
        },
        {
            name: 'Manajemen Akun',
            href: route('admin.akun'),
            icon: 'mdi:account-group',
            active: currentPath.startsWith('/admin/akun'),
        },
    ];

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Mobile sidebar backdrop */}
            {mobileSidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-gray-600 bg-opacity-75 lg:hidden"
                    onClick={() => setMobileSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 bg-indigo-800 transform transition-all duration-300 ease-in-out
                    ${sidebarCollapsed ? 'w-20' : 'w-64'}
                    ${mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
                    lg:translate-x-0
                `}
            >
                <div className="flex flex-col h-full">
                    {/* Logo */}
                    <div className="flex items-center justify-between h-16 px-4 bg-indigo-900">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                                <span className="text-indigo-800 font-bold text-lg">E</span>
                            </div>
                            {!sidebarCollapsed && (
                                <span className="text-white font-bold text-lg whitespace-nowrap">E-SIMPATI</span>
                            )}
                        </div>
                        <button
                            className="lg:hidden text-white hover:text-gray-200"
                            onClick={() => setMobileSidebarOpen(false)}
                        >
                            <Icon icon="mdi:close" className="w-6 h-6" />
                        </button>
                    </div>

                    {/* Toggle Button - Desktop Only */}
                    <div className="hidden lg:flex justify-end px-3 py-2 border-b border-indigo-700">
                        <button
                            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                            className="p-2 rounded-lg text-indigo-200 hover:bg-indigo-700 hover:text-white transition-colors"
                            title={sidebarCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
                        >
                            <Icon 
                                icon={sidebarCollapsed ? 'mdi:chevron-double-right' : 'mdi:chevron-double-left'} 
                                className="w-5 h-5" 
                            />
                        </button>
                    </div>

                    {/* Admin Badge */}
                    {!sidebarCollapsed && (
                        <div className="px-4 py-3 border-b border-indigo-700">
                            <span className="px-3 py-1 bg-indigo-600 text-white text-xs font-semibold rounded-full">
                                ADMIN PANEL
                            </span>
                        </div>
                    )}

                    {/* Navigation */}
                    <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
                        {menuItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-all group relative
                                    ${item.active
                                        ? 'bg-indigo-600 text-white shadow-lg'
                                        : 'text-indigo-100 hover:bg-indigo-700 hover:text-white'
                                    }
                                    ${sidebarCollapsed ? 'justify-center' : ''}
                                `}
                                title={sidebarCollapsed ? item.name : ''}
                            >
                                <Icon icon={item.icon} className="w-5 h-5 flex-shrink-0" />
                                {!sidebarCollapsed && <span>{item.name}</span>}
                                
                                {/* Tooltip for collapsed state */}
                                {sidebarCollapsed && (
                                    <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50">
                                        {item.name}
                                    </div>
                                )}
                            </Link>
                        ))}
                    </nav>

                    {/* User Info & Logout */}
                    <div className="p-3 border-t border-indigo-700">
                        {!sidebarCollapsed ? (
                            <>
                                <div className="flex items-center gap-3 px-3 py-2 mb-2">
                                    <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
                                        <span className="text-white font-semibold text-sm">
                                            {auth?.user?.nama_user?.charAt(0)?.toUpperCase()}
                                        </span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium text-white truncate">
                                            {auth?.user?.nama_user}
                                        </p>
                                        <p className="text-xs text-indigo-300 truncate">
                                            {auth?.user?.email}
                                        </p>
                                    </div>
                                </div>
                                <button
                                    onClick={handleLogout}
                                    className="flex items-center gap-3 w-full px-3 py-2.5 text-sm font-medium text-indigo-100 hover:bg-indigo-700 hover:text-white rounded-lg transition-all"
                                >
                                    <Icon icon="mdi:logout" className="w-5 h-5" />
                                    Logout
                                </button>
                            </>
                        ) : (
                            <div className="flex flex-col items-center gap-2">
                                <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center">
                                    <span className="text-white font-semibold text-sm">
                                        {auth?.user?.nama_user?.charAt(0)?.toUpperCase()}
                                    </span>
                                </div>
                                <button
                                    onClick={handleLogout}
                                    className="p-2.5 text-indigo-100 hover:bg-indigo-700 hover:text-white rounded-lg transition-all group relative"
                                    title="Logout"
                                >
                                    <Icon icon="mdi:logout" className="w-5 h-5" />
                                    <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50">
                                        Logout
                                    </div>
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <div className={`transition-all duration-300 ${sidebarCollapsed ? 'lg:pl-20' : 'lg:pl-64'}`}>
                {/* Top Header */}
                <header className="sticky top-0 z-30 bg-white shadow-sm">
                    <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
                        <button
                            className="lg:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                            onClick={() => setMobileSidebarOpen(true)}
                        >
                            <Icon icon="mdi:menu" className="w-6 h-6" />
                        </button>
                        <div className="flex-1 lg:flex-none">
                            <h1 className="text-lg font-semibold text-gray-800 lg:hidden">E-SIMPATI Admin</h1>
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="hidden sm:block text-sm text-gray-600">
                                Selamat datang, <span className="font-medium">{auth?.user?.nama_user}</span>
                            </span>
                            <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center lg:hidden">
                                <span className="text-white font-semibold text-xs">
                                    {auth?.user?.nama_user?.charAt(0)?.toUpperCase()}
                                </span>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="p-4 sm:p-6 lg:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
