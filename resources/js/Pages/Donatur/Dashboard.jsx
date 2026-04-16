import { Head, Link } from '@inertiajs/react';
import DonaturLayout from '@/Layouts/DonaturLayout';
import { useState, useMemo } from 'react';
import {
    useReactTable,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    flexRender,
} from '@tanstack/react-table';

const formatRupiah = (amount) =>
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount);

export default function Dashboard({ siswas, kotaOptions, kebutuhanOptions }) {
    const [filterKota, setFilterKota] = useState('');
    const [filterJenjang, setFilterJenjang] = useState('');
    const [filterKebutuhan, setFilterKebutuhan] = useState('');

    const filteredData = useMemo(() => {
        return siswas.filter((s) => {
            const matchKota = !filterKota || s.kota_sekolah === filterKota;
            const matchJenjang = !filterJenjang || s.tingkat_sekolah === filterJenjang;
            const matchKebutuhan = !filterKebutuhan || s.jenis_kebutuhan === filterKebutuhan;
            return matchKota && matchJenjang && matchKebutuhan;
        });
    }, [siswas, filterKota, filterJenjang, filterKebutuhan]);

    const columns = useMemo(() => [
        {
            header: 'Nama Siswa',
            accessorKey: 'nama_siswa',
        },
        {
            header: 'Sekolah',
            accessorKey: 'nama_sekolah',
        },
        {
            header: 'Kota',
            accessorKey: 'kota_sekolah',
        },
        {
            header: 'Jenjang',
            accessorKey: 'tingkat_sekolah',
        },
        {
            header: 'Jenis Kebutuhan',
            accessorKey: 'jenis_kebutuhan',
        },
        {
            header: 'Nominal',
            accessorKey: 'nominal_bantuan',
            cell: ({ getValue }) => formatRupiah(getValue()),
        },
        {
            header: 'Aksi',
            id: 'aksi',
            cell: ({ row }) => (
                <Link
                    href={route('donatur.siswa.detail', row.original.id)}
                    className="px-3 py-1 bg-blue-600 text-white text-xs rounded-lg hover:bg-blue-700 transition"
                >
                    Lihat Detail
                </Link>
            ),
        },
    ], []);

    const table = useReactTable({
        data: filteredData,
        columns,
        getCoreRowModel: getCoreRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        initialState: { pagination: { pageSize: 10 } },
    });

    return (
        <DonaturLayout>
            <Head title="Daftar Siswa" />

            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Daftar Siswa Butuh Bantuan</h1>
                <p className="text-gray-500 text-sm mt-1">Pilih siswa yang ingin Anda bantu</p>
            </div>

            <div className="bg-white rounded-xl shadow p-6">
                {/* Filter Bar */}
                <div className="flex flex-wrap gap-4 mb-6">
                    <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1">Kota</label>
                        <select
                            value={filterKota}
                            onChange={(e) => setFilterKota(e.target.value)}
                            className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                        >
                            <option value="">Semua Kota</option>
                            {kotaOptions.map((k) => (
                                <option key={k} value={k}>{k}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1">Jenjang</label>
                        <select
                            value={filterJenjang}
                            onChange={(e) => setFilterJenjang(e.target.value)}
                            className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                        >
                            <option value="">Semua Jenjang</option>
                            <option value="SD">SD</option>
                            <option value="SMP">SMP</option>
                            <option value="SMA">SMA</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1">Jenis Kebutuhan</label>
                        <select
                            value={filterKebutuhan}
                            onChange={(e) => setFilterKebutuhan(e.target.value)}
                            className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                        >
                            <option value="">Semua Kebutuhan</option>
                            {kebutuhanOptions.map((k) => (
                                <option key={k} value={k}>{k}</option>
                            ))}
                        </select>
                    </div>

                    {(filterKota || filterJenjang || filterKebutuhan) && (
                        <div className="flex items-end">
                            <button
                                onClick={() => { setFilterKota(''); setFilterJenjang(''); setFilterKebutuhan(''); }}
                                className="px-3 py-1.5 text-sm text-gray-500 hover:text-gray-700 underline"
                            >
                                Reset Filter
                            </button>
                        </div>
                    )}
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            {table.getHeaderGroups().map((headerGroup) => (
                                <tr key={headerGroup.id} className="bg-gray-50 text-left">
                                    {headerGroup.headers.map((header) => (
                                        <th key={header.id} className="px-4 py-3 font-medium text-gray-600">
                                            {flexRender(header.column.columnDef.header, header.getContext())}
                                        </th>
                                    ))}
                                </tr>
                            ))}
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {table.getRowModel().rows.map((row) => (
                                <tr key={row.id} className="hover:bg-gray-50">
                                    {row.getVisibleCells().map((cell) => (
                                        <td key={cell.id} className="px-4 py-3 text-gray-700">
                                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                            {table.getRowModel().rows.length === 0 && (
                                <tr>
                                    <td colSpan={7} className="px-4 py-8 text-center text-gray-400">
                                        Tidak ada siswa yang membutuhkan bantuan saat ini
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-between mt-4 text-sm text-gray-600">
                    <p>
                        Menampilkan {table.getRowModel().rows.length} dari {filteredData.length} siswa
                    </p>
                    <div className="flex gap-2">
                        <button
                            onClick={() => table.previousPage()}
                            disabled={!table.getCanPreviousPage()}
                            className="px-3 py-1 border rounded disabled:opacity-40 hover:bg-gray-50"
                        >
                            &larr; Prev
                        </button>
                        <span className="px-3 py-1">
                            Hal {table.getState().pagination.pageIndex + 1} / {table.getPageCount()}
                        </span>
                        <button
                            onClick={() => table.nextPage()}
                            disabled={!table.getCanNextPage()}
                            className="px-3 py-1 border rounded disabled:opacity-40 hover:bg-gray-50"
                        >
                            Next &rarr;
                        </button>
                    </div>
                </div>
            </div>
        </DonaturLayout>
    );
}
