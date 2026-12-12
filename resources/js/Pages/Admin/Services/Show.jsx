import { Link } from '@inertiajs/react';
import {
    Bar,
    BarChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts';
import AdminLayout from '../../../layouts/AdminLayout';

export default function Show({ service, chartData, reviews }) {
    const getInitials = (name = '') =>
        name
            .split(' ')
            .slice(0, 2)
            .map((part) => part[0])
            .join('')
            .toUpperCase();

    return (
        <AdminLayout>
            <div className="mb-6">
                <Link
                    href="/admin/dashboard"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-teal-700 transition"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                    </svg>
                    Kembali ke Dashboard
                </Link>
            </div>

            <div className="mb-8">
                <p className="text-xs font-semibold uppercase tracking-wider text-teal-700 mb-1">
                    Detail Performa Layanan
                </p>
                <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                    {service.name}
                </h1>
            </div>

            {/* Ringkasan Statistik & Grafik */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
                <div className="lg:col-span-4 grid grid-cols-1 gap-4">
                    <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                            Rata-rata Rating
                        </p>
                        <div className="flex items-baseline gap-2 mt-1.5">
                            <span className="text-3xl font-bold text-slate-900 tabular-nums">
                                {service.review_count > 0 ? service.average_rating : '0.0'}
                            </span>
                            <span className="text-sm text-slate-400">/ 5.0</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
                            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                                Total Ulasan
                            </p>
                            <p className="text-2xl font-bold text-slate-900 mt-1.5 tabular-nums">
                                {service.review_count}
                            </p>
                        </div>

                        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
                            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                                Skor Kepuasan
                            </p>
                            <p className="text-2xl font-bold text-teal-700 mt-1.5 tabular-nums">
                                {service.review_count > 0 ? `${service.satisfaction_score}%` : '0%'}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-8 bg-white border border-slate-200/80 rounded-2xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
                    <h2 className="font-bold text-slate-900 text-base mb-1">
                        Distribusi Bintang
                    </h2>
                    <p className="text-xs text-slate-500 mb-4">
                        Sebaran jumlah penilaian per tingkat bintang
                    </p>
                    <div className="h-52 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartData} layout="vertical" margin={{ left: -10, right: 16 }}>
                                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
                                <XAxis
                                    type="number"
                                    allowDecimals={false}
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#64748b', fontSize: 12 }}
                                />
                                <YAxis
                                    dataKey="bintang"
                                    type="category"
                                    width={45}
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#334155', fontSize: 12, fontWeight: 600 }}
                                />
                                <Tooltip
                                    cursor={{ fill: '#f1f5f9' }}
                                    contentStyle={{
                                        borderRadius: '12px',
                                        border: '1px solid #e2e8f0',
                                        fontSize: '12px',
                                    }}
                                />
                                <Bar
                                    dataKey="jumlah"
                                    name="Jumlah Ulasan"
                                    fill="#0f766e"
                                    radius={[0, 8, 8, 0]}
                                    barSize={20}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Tabel Daftar Ulasan */}
            <div className="bg-white border border-slate-200/80 rounded-2xl shadow-[0_1px_3px_rgba(15,23,42,0.03)] overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                    <h2 className="font-bold text-slate-900 text-base">Daftar Ulasan Pelanggan</h2>
                    <span className="text-xs font-semibold text-slate-500">
                        {reviews.length} Ulasan
                    </span>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                        <thead>
                            <tr className="bg-slate-50/80 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-200/80">
                                <th className="py-3.5 px-6 font-semibold">Pelanggan</th>
                                <th className="py-3.5 px-6 font-semibold">Rating</th>
                                <th className="py-3.5 px-6 font-semibold">Ulasan</th>
                                <th className="py-3.5 px-6 font-semibold">Tanggal</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {reviews.length === 0 ? (
                                <tr>
                                    <td colSpan="4" className="py-10 px-6 text-center text-slate-400">
                                        Belum ada ulasan yang masuk untuk layanan ini.
                                    </td>
                                </tr>
                            ) : (
                                reviews.map((review) => (
                                    <tr key={review.id} className="hover:bg-slate-50/60 transition-colors">
                                        <td className="py-4 px-6">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-teal-50 text-teal-800 flex items-center justify-center text-xs font-bold shrink-0">
                                                    {getInitials(review.user_name)}
                                                </div>
                                                <span className="font-semibold text-slate-900">
                                                    {review.user_name}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6">
                                            <span className="inline-flex items-center gap-1 rounded-lg bg-amber-50 border border-amber-200/70 px-2.5 py-1 text-xs font-bold text-amber-700">
                                                {review.rating}.0 ★
                                            </span>
                                        </td>
                                        <td className="py-4 px-6 text-slate-600 max-w-md">
                                            {review.comment}
                                        </td>
                                        <td className="py-4 px-6 text-slate-400 text-xs whitespace-nowrap">
                                            {review.created_at}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </AdminLayout>
    );
}