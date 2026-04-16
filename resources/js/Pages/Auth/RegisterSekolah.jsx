import { Head, Link, useForm, usePage } from '@inertiajs/react';

export default function RegisterSekolah() {
    const { flash } = usePage().props;
    const { data, setData, post, processing, errors, wasSuccessful } = useForm({
        nama_sekolah: '',
        kota_sekolah: '',
        no_telepon_sekolah: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('register.sekolah'));
    };

    return (
        <>
            <Head title="Daftar Sekolah" />
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-100 py-10">
                <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
                    <div className="text-center mb-8">
                        <h1 className="text-2xl font-bold text-green-700">Daftarkan Sekolah</h1>
                        <p className="text-gray-500 text-sm mt-1">Daftarkan sekolah Anda untuk mendapatkan bantuan</p>
                    </div>

                    {flash?.info && (
                        <div className="mb-4 p-4 bg-yellow-50 border border-yellow-200 text-yellow-800 rounded-lg text-sm">
                            <p className="font-medium">Pendaftaran Berhasil!</p>
                            <p className="mt-1">{flash.info}</p>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Nama Sekolah</label>
                            <input
                                type="text"
                                value={data.nama_sekolah}
                                onChange={(e) => setData('nama_sekolah', e.target.value)}
                                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                                placeholder="SD/SMP/SMA Nama Sekolah"
                            />
                            {errors.nama_sekolah && <p className="text-red-500 text-xs mt-1">{errors.nama_sekolah}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Kota/Kabupaten</label>
                            <input
                                type="text"
                                value={data.kota_sekolah}
                                onChange={(e) => setData('kota_sekolah', e.target.value)}
                                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                                placeholder="Bandung"
                            />
                            {errors.kota_sekolah && <p className="text-red-500 text-xs mt-1">{errors.kota_sekolah}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">No. Telepon Sekolah</label>
                            <input
                                type="text"
                                value={data.no_telepon_sekolah}
                                onChange={(e) => setData('no_telepon_sekolah', e.target.value)}
                                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                                placeholder="022xxxxxxx"
                            />
                            {errors.no_telepon_sekolah && <p className="text-red-500 text-xs mt-1">{errors.no_telepon_sekolah}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                            <input
                                type="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                                placeholder="sekolah@contoh.com"
                            />
                            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                            <input
                                type="password"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                                placeholder="••••••••"
                            />
                            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Konfirmasi Password</label>
                            <input
                                type="password"
                                value={data.password_confirmation}
                                onChange={(e) => setData('password_confirmation', e.target.value)}
                                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                                placeholder="••••••••"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full bg-green-600 text-white py-2 rounded-lg font-medium hover:bg-green-700 transition disabled:opacity-50"
                        >
                            {processing ? 'Mendaftarkan...' : 'Daftar Sekolah'}
                        </button>
                    </form>

                    <p className="mt-6 text-center text-sm text-gray-500">
                        Sudah punya akun?{' '}
                        <Link href={route('login')} className="text-green-600 font-medium hover:underline">
                            Masuk
                        </Link>
                    </p>
                </div>
            </div>
        </>
    );
}
