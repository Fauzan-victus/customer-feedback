import { Link } from '@inertiajs/react';
import { useRef, useState } from 'react';
import {
    Bar,
    BarChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts';
import AdminLayout from '../../layouts/AdminLayout';

export default function Dashboard({ services, chartData, customers }) {
    const [selectedCustomer, setSelectedCustomer] = useState(null);
    const sliderRef = useRef(null);

    const scrollCards = (direction) => {
        if (!sliderRef.current) return;
        const scrollAmount = sliderRef.current.clientWidth / 3 + 8;
        sliderRef.current.scrollBy({
            left: direction === 'left' ? -scrollAmount : scrollAmount,
            behavior: 'smooth',
        });
    };

    const getInitials = (name = '') =>
        name
            .split(' ')
            .slice(0, 2)
            .map((part) => part[0])
            .join('')
            .toUpperCase();

    return (
        <AdminLayout fullScreen>
            {/* Header Section Compact */}
            <div className="mb-4 shrink-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                    <div className="flex items-center gap-2.5">
                        <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                            Dashboard Rating per Layanan
                        </h1>
                        <span className="hidden sm:inline-block text-[11px] font-semibold uppercase tracking-wider text-teal-700 bg-teal-50 border border-teal-200/70 px-2 py-0.5 rounded-md">
                            Ringkasan Performa
                        </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                        Klik salah satu kartu layanan untuk melihat rincian ulasan pelanggan.
                    </p>
                </div>

                {services.length > 3 && (
                    <div className="flex items-center gap-1.5 self-start sm:self-auto">
                        <button
                            type="button"
                            onClick={() => scrollCards('left')}
                            className="w-8 h-8 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-300 text-slate-700 flex items-center justify-center transition shadow-2xs cursor-pointer"
                            title="Geser ke kiri"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                            </svg>
                        </button>
                        <button
                            type="button"
                            onClick={() => scrollCards('right')}
                            className="w-8 h-8 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-300 text-slate-700 flex items-center justify-center transition shadow-2xs cursor-pointer"
                            title="Geser ke kanan"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                            </svg>
                        </button>
                    </div>
                )}
            </div>

            {/* Kartu Ringkasan per Layanan (Horizontal Scroll tanpa batang scrollbar) */}
            {services.length === 0 ? (
                <div className="shrink-0 bg-white border border-slate-200/80 rounded-2xl p-6 text-center text-sm text-slate-500 mb-4">
                    Belum ada data layanan. Silakan tambahkan layanan terlebih dahulu di menu Kelola Layanan.
                </div>
            ) : (
                <div
                    ref={sliderRef}
                    className="shrink-0 flex gap-4 overflow-x-auto no-scrollbar mb-4 snap-x snap-mandatory scroll-smooth"
                >
                    {services.map((service) => (
                        <Link
                            key={service.id}
                            href={`/admin/dashboard/${service.id}`}
                            className="group shrink-0 w-full md:w-[calc((100%-2rem)/3)] snap-start block bg-white border border-slate-200/80 hover:border-teal-600/50 rounded-2xl p-4 sm:p-5 shadow-[0_1px_3px_rgba(15,23,42,0.03)] hover:shadow-sm transition-all"
                        >
                            <div className="flex items-start justify-between gap-2 mb-2.5">
                                <h2 className="font-bold text-slate-900 text-sm sm:text-[15px] leading-snug line-clamp-1 group-hover:text-teal-800 transition-colors">
                                    {service.name}
                                </h2>
                                <span className="shrink-0 text-slate-400 group-hover:text-teal-700 group-hover:translate-x-0.5 transition-all">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                                    </svg>
                                </span>
                            </div>

                            <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center gap-1.5">
                                    <span className="text-xl font-bold text-slate-900 tabular-nums">
                                        {service.review_count > 0 ? service.average_rating : '0.0'}
                                    </span>
                                    <svg className="w-4 h-4 text-amber-400 fill-amber-400" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                </div>
                                <span className="text-[11px] font-semibold text-teal-800 bg-teal-50 border border-teal-200/70 px-2 py-0.5 rounded-full tabular-nums">
                                    Skor {service.review_count > 0 ? `${service.satisfaction_score}%` : '0%'}
                                </span>
                            </div>

                            {/* Progress Bar Kepuasan */}
                            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden mb-2">
                                <div
                                    className="h-full bg-teal-600 rounded-full transition-all duration-300"
                                    style={{ width: `${service.review_count > 0 ? service.satisfaction_score : 0}%` }}
                                />
                            </div>

                            <p className="text-[11px] text-slate-500">
                                Total <span className="font-semibold text-slate-700">{service.review_count}</span> ulasan masuk
                            </p>
                        </Link>
                    ))}
                </div>
            )}

            {/* Bagian Bawah: Mengisi Sisa Tinggi Layar Secara Otomatis */}
            <div className="lg:flex-1 lg:min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Grafik Distribusi Bintang */}
                <div className="lg:col-span-7 bg-white border border-slate-200/80 rounded-2xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.03)] flex flex-col lg:min-h-0">
                    <div className="shrink-0 flex items-center justify-between mb-3">
                        <div>
                            <h2 className="font-bold text-slate-900 text-sm sm:text-base">
                                Distribusi Bintang Keseluruhan
                            </h2>
                            <p className="text-xs text-slate-500">
                                Akumulasi penilaian bintang 1 sampai 5 dari seluruh layanan
                            </p>
                        </div>
                        <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md">
                            Recharts
                        </span>
                    </div>

                    <div className="relative flex-1 min-h-[210px] lg:min-h-0 w-full">
                        <div className="absolute inset-0">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={chartData} margin={{ top: 8, right: 12, left: -20, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                    <XAxis
                                        dataKey="bintang"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#475569', fontSize: 12, fontWeight: 600 }}
                                    />
                                    <YAxis
                                        allowDecimals={false}
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#64748b', fontSize: 12 }}
                                    />
                                    <Tooltip
                                        cursor={{ fill: '#f1f5f9' }}
                                        contentStyle={{
                                            borderRadius: '12px',
                                            border: '1px solid #e2e8f0',
                                            boxShadow: '0 4px 12px rgba(15,23,42,0.06)',
                                            fontSize: '12px',
                                        }}
                                    />
                                    <Bar
                                        dataKey="jumlah"
                                        name="Jumlah Ulasan"
                                        fill="#0f766e"
                                        radius={[8, 8, 0, 0]}
                                        maxBarSize={46}
                                    />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                {/* Daftar Pelanggan (Scroll Internal di Dalam Kartu) */}
                <div className="lg:col-span-5 bg-white border border-slate-200/80 rounded-2xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.03)] flex flex-col lg:min-h-0">
                    <div className="shrink-0 flex items-center justify-between mb-3">
                        <div>
                            <h2 className="font-bold text-slate-900 text-sm sm:text-base">
                                Daftar Pelanggan
                            </h2>
                            <p className="text-xs text-slate-500">
                                Klik nama pelanggan untuk melihat detail aktivitas
                            </p>
                        </div>
                        <span className="text-xs font-semibold bg-teal-50 text-teal-800 border border-teal-200/70 px-2.5 py-0.5 rounded-full">
                            {customers.length} Akun
                        </span>
                    </div>

                    {customers.length === 0 ? (
                        <div className="flex-1 flex items-center justify-center text-sm text-slate-400 py-8">
                            Belum ada pelanggan terdaftar.
                        </div>
                    ) : (
                        <div className="flex-1 overflow-y-auto space-y-2 pr-1 max-h-72 lg:max-h-none">
                            {customers.map((customer) => (
                                <button
                                    key={customer.id}
                                    type="button"
                                    onClick={() => setSelectedCustomer(customer)}
                                    className="w-full text-left rounded-xl border border-slate-200/80 hover:border-teal-600/40 hover:bg-slate-50/80 p-3 transition flex items-center gap-3 cursor-pointer group"
                                >
                                    <div className="w-8 h-8 rounded-full bg-slate-100 group-hover:bg-teal-100 text-slate-700 group-hover:text-teal-800 flex items-center justify-center text-xs font-bold shrink-0 transition-colors">
                                        {getInitials(customer.name)}
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <div className="flex items-center justify-between gap-2">
                                            <p className="font-semibold text-sm text-slate-900 truncate">
                                                {customer.name}
                                            </p>
                                            <span className="text-xs text-teal-700 font-semibold shrink-0 opacity-80 group-hover:opacity-100">
                                                Detail ›
                                            </span>
                                        </div>
                                        <p className="text-xs text-slate-500 truncate">
                                            {customer.email}
                                        </p>
                                        <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-500">
                                            <span>Gabung {customer.joined_at}</span>
                                            <span>·</span>
                                            <span className="font-semibold text-amber-600">
                                                {customer.reviews_count} Ulasan
                                            </span>
                                            <span>·</span>
                                            <span className="font-semibold text-teal-700">
                                                {customer.complaints_count} Keluhan
                                            </span>
                                        </div>
                                    </div>
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Modal Detail Pelanggan */}
            {selectedCustomer && (
                <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-2xl border border-slate-200 max-w-lg w-full p-6 shadow-xl max-h-[85vh] overflow-y-auto">
                        <div className="flex items-start justify-between border-b border-slate-100 pb-4 mb-5">
                            <div className="flex items-center gap-3">
                                <div className="w-11 h-11 rounded-full bg-teal-700 text-white flex items-center justify-center text-sm font-bold shrink-0">
                                    {getInitials(selectedCustomer.name)}
                                </div>
                                <div>
                                    <h2 className="text-lg font-bold text-slate-900">
                                        {selectedCustomer.name}
                                    </h2>
                                    <p className="text-xs text-slate-500">
                                        {selectedCustomer.email} · Bergabung {selectedCustomer.joined_at}
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={() => setSelectedCustomer(null)}
                                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        {/* Ringkasan Statistik Pelanggan */}
                        <div className="grid grid-cols-2 gap-3 mb-6">
                            <div className="rounded-xl bg-amber-50/70 border border-amber-200/80 p-3.5">
                                <p className="text-xs font-medium text-amber-800">Total Ulasan</p>
                                <p className="text-2xl font-bold text-amber-950 mt-0.5 tabular-nums">
                                    {selectedCustomer.reviews_count}
                                </p>
                            </div>
                            <div className="rounded-xl bg-teal-50/70 border border-teal-200/80 p-3.5">
                                <p className="text-xs font-medium text-teal-800">Total Keluhan / Saran</p>
                                <p className="text-2xl font-bold text-teal-950 mt-0.5 tabular-nums">
                                    {selectedCustomer.complaints_count}
                                </p>
                            </div>
                        </div>

                        {/* Riwayat Ulasan */}
                        <div className="mb-6">
                            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2.5">
                                Riwayat Rating &amp; Ulasan
                            </h3>
                            {selectedCustomer.reviews.length === 0 ? (
                                <p className="text-xs text-slate-400 italic bg-slate-50 rounded-xl p-3.5">
                                    Belum pernah memberi rating layanan.
                                </p>
                            ) : (
                                <div className="space-y-2.5">
                                    {selectedCustomer.reviews.map((rev) => (
                                        <div
                                            key={rev.id}
                                            className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-3.5 text-xs"
                                        >
                                            <div className="flex justify-between items-center font-semibold text-slate-900 mb-1">
                                                <span>{rev.service_name}</span>
                                                <span className="inline-flex items-center gap-1 text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200/70">
                                                    {rev.rating}.0 ★
                                                </span>
                                            </div>
                                            <p className="text-slate-600 leading-relaxed">{rev.comment}</p>
                                            <p className="text-[11px] text-slate-400 mt-1.5">
                                                {rev.created_at}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Riwayat Keluhan */}
                        <div>
                            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2.5">
                                Riwayat Keluhan &amp; Saran
                            </h3>
                            {selectedCustomer.complaints.length === 0 ? (
                                <p className="text-xs text-slate-400 italic bg-slate-50 rounded-xl p-3.5">
                                    Belum pernah mengirim keluhan atau saran.
                                </p>
                            ) : (
                                <div className="space-y-2.5">
                                    {selectedCustomer.complaints.map((comp) => (
                                        <div
                                            key={comp.id}
                                            className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-3.5 text-xs"
                                        >
                                            <div className="flex justify-between items-center gap-2 mb-1">
                                                <span className="font-semibold text-slate-900 capitalize">
                                                    [{comp.type}] {comp.subject}
                                                </span>
                                                <span
                                                    className={`px-2 py-0.5 rounded-full text-[10px] font-semibold capitalize shrink-0 ${
                                                        comp.status === 'dibalas'
                                                            ? 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20'
                                                            : 'bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-600/20'
                                                    }`}
                                                >
                                                    {comp.status}
                                                </span>
                                            </div>
                                            <p className="text-[11px] text-slate-400">
                                                {comp.created_at}
                                                {comp.service_name && ` · ${comp.service_name}`}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end">
                            <button
                                onClick={() => setSelectedCustomer(null)}
                                className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition cursor-pointer"
                            >
                                Tutup
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}