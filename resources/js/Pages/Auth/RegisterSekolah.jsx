import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';
import KotaAutocomplete from '@/Components/KotaAutocomplete';
import kotaKabupatenIndonesia from '@/data/kotaKabupaten';

const EyeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
);

const EyeOffIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
    </svg>
);

export default function RegisterSekolah() {
    const { flash } = usePage().props;
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [agreeTerms, setAgreeTerms] = useState(false);
    const [phoneNumber, setPhoneNumber] = useState('');
    const [clientErrors, setClientErrors] = useState({});

    const { data, setData, post, processing, errors } = useForm({
        nama_sekolah: '',
        kota_sekolah: '',
        no_telepon_sekolah: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    // Validasi kota - harus dari daftar yang valid
    const validateKota = (value) => {
        if (!value) return null;
        if (/\d/.test(value)) {
            return 'Kota/Kabupaten tidak boleh mengandung angka';
        }
        if (value.length >= 2 && !kotaKabupatenIndonesia.some(k => k.toLowerCase().includes(value.toLowerCase()))) {
            return 'Kota/Kabupaten tidak ditemukan dalam daftar';
        }
        return null;
    };

    // Validasi nomor telepon Indonesia
    const validatePhone = (value) => {
        if (!value) return null;
        if (value.length > 0 && value.length < 9) {
            return 'Nomor telepon minimal 9 digit (contoh: 8123456789)';
        }
        if (value.length > 13) {
            return 'Nomor telepon maksimal 13 digit';
        }
        return null;
    };

    // Validasi email
    const validateEmail = (value) => {
        if (!value) return null;
        // Regex untuk validasi email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            return 'Format email tidak valid (contoh: nama@email.com)';
        }
        return null;
    };

    // Handle perubahan email dengan validasi
    const handleEmailChange = (e) => {
        const value = e.target.value;
        setData('email', value);
        const error = validateEmail(value);
        setClientErrors(prev => ({ ...prev, email: error }));
    };

    // Handle perubahan kota dengan validasi
    const handleKotaChange = (value) => {
        setData('kota_sekolah', value);
        const error = validateKota(value);
        setClientErrors(prev => ({ ...prev, kota_sekolah: error }));
    };

    // Handle perubahan nomor telepon - hanya angka
    const handlePhoneChange = (e) => {
        const value = e.target.value;
        // Hanya izinkan angka
        const numbersOnly = value.replace(/\D/g, '');
        
        // Maksimal 13 digit
        const trimmed = numbersOnly.slice(0, 13);
        
        setPhoneNumber(trimmed);
        setData('no_telepon_sekolah', trimmed ? `+62${trimmed}` : '');
        
        const error = validatePhone(trimmed);
        setClientErrors(prev => ({ ...prev, no_telepon_sekolah: error }));
    };

    // Cek apakah form valid untuk submit
    const isFormValid = () => {
        const kotaValid = data.kota_sekolah && kotaKabupatenIndonesia.includes(data.kota_sekolah);
        const phoneValid = phoneNumber.length >= 9 && phoneNumber.length <= 13;
        return kotaValid && phoneValid && !clientErrors.kota_sekolah && !clientErrors.no_telepon_sekolah;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!agreeTerms) {
            alert('Anda harus menyetujui syarat dan ketentuan');
            return;
        }
        
        // Validasi kota harus dari daftar
        if (!kotaKabupatenIndonesia.includes(data.kota_sekolah)) {
            setClientErrors(prev => ({ ...prev, kota_sekolah: 'Pilih kota/kabupaten dari daftar yang tersedia' }));
            return;
        }
        
        // Validasi nomor telepon
        if (phoneNumber.length < 9) {
            setClientErrors(prev => ({ ...prev, no_telepon_sekolah: 'Nomor telepon minimal 9 digit' }));
            return;
        }
        
        post(route('register.sekolah'));
    };

    const getPasswordStrength = (password) => {
        let strength = 0;
        if (password.length >= 8) strength++;
        if (/[a-z]/.test(password)) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/[0-9]/.test(password)) strength++;
        if (/[^a-zA-Z0-9]/.test(password)) strength++;
        return strength;
    };

    const passwordStrength = getPasswordStrength(data.password);
    const strengthColors = ['bg-gray-200', 'bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-lime-500', 'bg-green-500'];
    const strengthLabels = ['', 'Sangat Lemah', 'Lemah', 'Cukup', 'Kuat', 'Sangat Kuat'];

    return (
        <>
            <Head title="Daftar Sekolah - E-SIMPATI" />
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-white to-emerald-100 p-4 py-10">
                <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md border border-gray-100">
                    {/* Header */}
                    <div className="text-center mb-6">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                            </svg>
                        </div>
                        <h1 className="text-2xl font-bold text-gray-800">Daftarkan Sekolah</h1>
                        <p className="text-gray-500 text-sm mt-2">Daftarkan sekolah Anda untuk mendapatkan bantuan</p>
                    </div>

                    {/* Success Message */}
                    {flash?.success && (
                        <div className="mb-6 p-4 bg-green-50 border-l-4 border-green-500 rounded-r-lg">
                            <div className="flex items-start gap-3">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <div>
                                    <p className="font-semibold text-green-800">Pendaftaran Berhasil!</p>
                                    <p className="text-sm text-green-700 mt-1">{flash.success}</p>
                                    <Link href={route('login')} className="inline-flex items-center gap-1 mt-3 text-sm font-medium text-green-700 hover:text-green-800">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                                        </svg>
                                        Ke halaman login
                                    </Link>
                                </div>
                            </div>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Nama Sekolah */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                Nama Sekolah <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                    </svg>
                                </div>
                                <input
                                    type="text"
                                    value={data.nama_sekolah}
                                    onChange={(e) => setData('nama_sekolah', e.target.value)}
                                    className={`w-full border ${errors.nama_sekolah ? 'border-red-300' : 'border-gray-300'} rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 transition-all`}
                                    placeholder="SD/SMP/SMA Nama Sekolah"
                                />
                            </div>
                            {errors.nama_sekolah && <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                {errors.nama_sekolah}
                            </p>}
                        </div>

                        {/* Kota/Kabupaten */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                Kota/Kabupaten <span className="text-red-500">*</span>
                            </label>
                            <KotaAutocomplete
                                value={data.kota_sekolah}
                                onChange={handleKotaChange}
                                error={errors.kota_sekolah || clientErrors.kota_sekolah}
                                placeholder="Ketik nama kota/kabupaten..."
                            />
                            <p className="text-xs text-gray-400 mt-1">Ketik minimal 2 huruf untuk mencari, lalu pilih dari daftar</p>
                            {(clientErrors.kota_sekolah || errors.kota_sekolah) && (
                                <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    {clientErrors.kota_sekolah || errors.kota_sekolah}
                                </p>
                            )}
                        </div>

                        {/* No Telepon Sekolah */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                No. Telepon Sekolah <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 flex items-center">
                                    <span className="pl-3 pr-2 text-gray-500 text-sm font-medium border-r border-gray-300 bg-gray-50 py-2.5 rounded-l-lg">
                                        +62
                                    </span>
                                </div>
                                <input
                                    type="tel"
                                    value={phoneNumber}
                                    onChange={handlePhoneChange}
                                    className={`w-full border ${clientErrors.no_telepon_sekolah || errors.no_telepon_sekolah ? 'border-red-300' : 'border-gray-300'} rounded-lg pl-16 pr-10 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 transition-all`}
                                    placeholder="8123456789"
                                    maxLength={13}
                                />
                                {phoneNumber && phoneNumber.length < 9 && (
                                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                                        <span className="text-xs text-gray-400">{phoneNumber.length}/9</span>
                                    </div>
                                )}
                            </div>
                            <p className="text-xs text-gray-400 mt-1">
                                Masukkan nomor tanpa 0 di depan (contoh: 8123456789)
                            </p>
                            {(clientErrors.no_telepon_sekolah || errors.no_telepon_sekolah) && (
                                <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    {clientErrors.no_telepon_sekolah || errors.no_telepon_sekolah}
                                </p>
                            )}
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                Email <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <input
                                    type="email"
                                    value={data.email}
                                    onChange={handleEmailChange}
                                    className={`w-full border ${clientErrors.email || errors.email ? 'border-red-300' : 'border-gray-300'} rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 transition-all`}
                                    placeholder="sekolah@email.com"
                                />
                            </div>
                            {(clientErrors.email || errors.email) && (
                                <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    {clientErrors.email || errors.email}
                                </p>
                            )}
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                Password <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                    </svg>
                                </div>
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    className={`w-full border ${errors.password ? 'border-red-300' : 'border-gray-300'} rounded-lg pl-10 pr-12 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 transition-all`}
                                    placeholder="Minimal 8 karakter"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                                >
                                    {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                                </button>
                            </div>
                            {/* Password Strength */}
                            {data.password && (
                                <div className="mt-2">
                                    <div className="flex gap-1 mb-1">
                                        {[1, 2, 3, 4, 5].map((level) => (
                                            <div
                                                key={level}
                                                className={`h-1.5 flex-1 rounded-full transition-all ${
                                                    level <= passwordStrength ? strengthColors[passwordStrength] : 'bg-gray-200'
                                                }`}
                                            />
                                        ))}
                                    </div>
                                    <p className={`text-xs ${passwordStrength >= 4 ? 'text-green-600' : passwordStrength >= 3 ? 'text-yellow-600' : 'text-red-500'}`}>
                                        Kekuatan: {strengthLabels[passwordStrength]}
                                    </p>
                                </div>
                            )}
                            {errors.password && <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                {errors.password}
                            </p>}
                        </div>

                        {/* Konfirmasi Password */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                Konfirmasi Password <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                    </svg>
                                </div>
                                <input
                                    type={showConfirmPassword ? 'text' : 'password'}
                                    value={data.password_confirmation}
                                    onChange={(e) => setData('password_confirmation', e.target.value)}
                                    className={`w-full border ${data.password_confirmation && data.password !== data.password_confirmation ? 'border-red-300' : 'border-gray-300'} rounded-lg pl-10 pr-12 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 transition-all`}
                                    placeholder="Ulangi password"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                                >
                                    {showConfirmPassword ? <EyeOffIcon /> : <EyeIcon />}
                                </button>
                            </div>
                            {data.password_confirmation && data.password !== data.password_confirmation && (
                                <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    Password tidak cocok
                                </p>
                            )}
                            {data.password_confirmation && data.password === data.password_confirmation && (
                                <p className="text-green-500 text-xs mt-1.5 flex items-center gap-1">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    Password cocok
                                </p>
                            )}
                        </div>

                        {/* Terms & Conditions */}
                        <div className="flex items-start gap-2">
                            <input
                                type="checkbox"
                                id="terms"
                                checked={agreeTerms}
                                onChange={(e) => setAgreeTerms(e.target.checked)}
                                className="w-4 h-4 mt-0.5 text-green-600 border-gray-300 rounded focus:ring-green-500 cursor-pointer"
                            />
                            <label htmlFor="terms" className="text-sm text-gray-600 cursor-pointer">
                                Saya menyetujui{' '}
                                <a href="#" className="text-green-600 hover:underline font-medium">Syarat & Ketentuan</a>
                                {' '}dan{' '}
                                <a href="#" className="text-green-600 hover:underline font-medium">Kebijakan Privasi</a>
                            </label>
                        </div>

                        {/* Info Box */}
                        <div className="p-3 bg-amber-50 rounded-lg border border-amber-100">
                            <div className="flex gap-2">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <p className="text-xs text-amber-700">
                                    Setelah mendaftar, akun Anda akan menunggu persetujuan admin sebelum dapat digunakan.
                                </p>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={processing || !agreeTerms}
                            className="w-full bg-green-600 text-white py-2.5 rounded-lg font-semibold hover:bg-green-700 focus:ring-4 focus:ring-green-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            {processing ? (
                                <>
                                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    <span>Mendaftarkan...</span>
                                </>
                            ) : (
                                <>
                                    <span>Daftar Sekolah</span>
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </>
                            )}
                        </button>
                    </form>

                    {/* Login Link */}
                    <p className="mt-6 text-center text-sm text-gray-600">
                        Sudah punya akun?{' '}
                        <Link href={route('login')} className="text-green-600 font-semibold hover:underline">
                            Masuk di sini
                        </Link>
                    </p>

                    {/* Footer */}
                    <p className="mt-4 text-center text-xs text-gray-400">
                        © 2024 E-SIMPATI
                    </p>
                </div>
            </div>
        </>
    );
}
