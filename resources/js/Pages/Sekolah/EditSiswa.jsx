// ini edit siswa sekolah
import { Head, Link, useForm } from '@inertiajs/react';
import SekolahLayout from '@/Layouts/SekolahLayout';

export default function EditSiswa({ siswa }) {
    const { data, setData, put, processing, errors } = useForm({
        nama_siswa: siswa.nama_siswa,
        kelas_siswa: siswa.kelas_siswa,
        tingkat_sekolah: siswa.tingkat_sekolah,
        jenis_kebutuhan: siswa.jenis_kebutuhan,
        nominal_bantuan: siswa.nominal_bantuan,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route('sekolah.siswa.update', siswa.id));
    };

    return (
        <SekolahLayout>
            <Head title="Edit Siswa" />

            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Edit Data Siswa</h1>
                <p className="text-gray-500 text-sm mt-1">Perbarui informasi siswa</p>
            </div>

            <div className="bg-white rounded-xl shadow p-6 max-w-2xl">
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Nama Siswa</label>
                        <input
                            type="text"
                            value={data.nama_siswa}
                            onChange={(e) => setData('nama_siswa', e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                        {errors.nama_siswa && <p className="text-red-500 text-xs mt-1">{errors.nama_siswa}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Kelas</label>
                            <input
                                type="text"
                                value={data.kelas_siswa}
                                onChange={(e) => setData('kelas_siswa', e.target.value)}
                                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                            />
                            {errors.kelas_siswa && <p className="text-red-500 text-xs mt-1">{errors.kelas_siswa}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Jenjang</label>
                            <select
                                value={data.tingkat_sekolah}
                                onChange={(e) => setData('tingkat_sekolah', e.target.value)}
                                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                            >
                                <option value="SD">SD</option>
                                <option value="SMP">SMP</option>
                                <option value="SMA">SMA</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Jenis Kebutuhan</label>
                        <select
                            value={data.jenis_kebutuhan}
                            onChange={(e) => setData('jenis_kebutuhan', e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                        >
                            <option value="">Pilih</option>
                            <option value="Biaya SPP">Biaya SPP</option>
                            <option value="Buku">Buku</option>
                            <option value="Seragam">Seragam</option>
                            <option value="ATK">ATK</option>
                        </select>
                        {errors.jenis_kebutuhan && <p className="text-red-500 text-xs mt-1">{errors.jenis_kebutuhan}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Nominal Bantuan (Rp)</label>
                        <input
                            type="number"
                            value={data.nominal_bantuan}
                            onChange={(e) => setData('nominal_bantuan', e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                            min="0"
                        />
                        {errors.nominal_bantuan && <p className="text-red-500 text-xs mt-1">{errors.nominal_bantuan}</p>}
                    </div>

                    <div className="flex gap-3 pt-2">
                        <button
                            type="submit"
                            disabled={processing}
                            className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition disabled:opacity-50"
                        >
                            {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                        </button>
                        <Link
                            href={route('sekolah.dashboard')}
                            className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition"
                        >
                            Batal
                        </Link>
                    </div>
                </form>
            </div>
        </SekolahLayout>
    );
}
