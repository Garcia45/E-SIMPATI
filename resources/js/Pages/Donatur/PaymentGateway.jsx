import { Head, router, useForm } from '@inertiajs/react';
import DonaturLayout from '@/Layouts/DonaturLayout';
import { useEffect, useState } from 'react';

const formatRupiah = (amount) =>
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount);

function useCountdown(waktuKunci) {
    const deadline = new Date(waktuKunci).getTime() + 30 * 60 * 1000;
    const [remaining, setRemaining] = useState(Math.max(0, deadline - Date.now()));

    useEffect(() => {
        const interval = setInterval(() => {
            const rem = Math.max(0, deadline - Date.now());
            setRemaining(rem);
            if (rem === 0) clearInterval(interval);
        }, 1000);
        return () => clearInterval(interval);
    }, [deadline]);

    const minutes = Math.floor(remaining / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);
    const isExpired = remaining === 0;

    return { minutes, seconds, isExpired };
}

export default function PaymentGateway({ donasi }) {
    const { data, setData, put, processing, errors } = useForm({
        metode_pembayaran: '',
    });

    const { minutes, seconds, isExpired } = useCountdown(donasi.waktu_kunci);

    const handleKonfirmasi = (e) => {
        e.preventDefault();
        put(route('donatur.donasi.konfirmasi', donasi.id));
    };

    const handleBatal = () => {
        if (confirm('Yakin ingin membatalkan donasi ini?')) {
            router.delete(route('donatur.donasi.batal', donasi.id));
        }
    };

    return (
        <DonaturLayout>
            <Head title="Konfirmasi Pembayaran" />

            <div className="max-w-xl mx-auto">
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-gray-800">Konfirmasi Pembayaran</h1>
                    <p className="text-gray-500 text-sm mt-1">Selesaikan donasi Anda sebelum waktu habis</p>
                </div>

                {/* Countdown */}
                <div className={`mb-6 p-4 rounded-xl text-center ${isExpired ? 'bg-red-50 border border-red-200' : 'bg-blue-50 border border-blue-200'}`}>
                    {isExpired ? (
                        <p className="text-red-700 font-semibold">Waktu pembayaran telah habis!</p>
                    ) : (
                        <>
                            <p className="text-sm text-blue-600 mb-1">Sisa waktu pembayaran</p>
                            <p className="text-4xl font-bold text-blue-700">
                                {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
                            </p>
                        </>
                    )}
                </div>

                {/* Ringkasan */}
                <div className="bg-white rounded-xl shadow p-6 mb-6">
                    <h2 className="text-lg font-semibold text-gray-800 mb-4">Ringkasan Donasi</h2>
                    <div className="space-y-3 text-sm">
                        <div className="flex justify-between">
                            <span className="text-gray-500">Nama Siswa</span>
                            <span className="font-medium text-gray-800">{donasi.nama_siswa}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500">Sekolah</span>
                            <span className="font-medium text-gray-800">{donasi.nama_sekolah}</span>
                        </div>
                        <div className="border-t pt-3 flex justify-between">
                            <span className="text-gray-600 font-medium">Total Donasi</span>
                            <span className="font-bold text-blue-700 text-base">{formatRupiah(donasi.nominal)}</span>
                        </div>
                    </div>
                </div>

                {/* Form Konfirmasi */}
                <form onSubmit={handleKonfirmasi}>
                    <div className="bg-white rounded-xl shadow p-6 mb-4">
                        <h2 className="text-lg font-semibold text-gray-800 mb-4">Metode Pembayaran</h2>
                        <div className="space-y-3">
                            {['Transfer Bank', 'E-Wallet'].map((method) => (
                                <label key={method} className="flex items-center gap-3 cursor-pointer p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition">
                                    <input
                                        type="radio"
                                        name="metode"
                                        value={method}
                                        checked={data.metode_pembayaran === method}
                                        onChange={(e) => setData('metode_pembayaran', e.target.value)}
                                        className="text-blue-600"
                                    />
                                    <span className="font-medium text-gray-700">{method}</span>
                                </label>
                            ))}
                        </div>
                        {errors.metode_pembayaran && (
                            <p className="text-red-500 text-xs mt-2">{errors.metode_pembayaran}</p>
                        )}
                    </div>

                    <div className="flex flex-col gap-3">
                        <button
                            type="submit"
                            disabled={processing || isExpired || !data.metode_pembayaran}
                            className="w-full py-3 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                            {processing ? 'Memproses...' : 'Konfirmasi Sudah Transfer'}
                        </button>

                        <button
                            type="button"
                            onClick={handleBatal}
                            className="w-full py-3 bg-red-100 text-red-700 font-semibold rounded-xl hover:bg-red-200 transition"
                        >
                            Batalkan Donasi
                        </button>
                    </div>
                </form>
            </div>
        </DonaturLayout>
    );
}
