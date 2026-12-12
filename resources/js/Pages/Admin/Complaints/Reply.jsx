import { Link, useForm } from '@inertiajs/react';
import AdminLayout from '../../../layouts/AdminLayout';

export default function Reply({ complaint }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        reply: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(`/admin/complaints/${complaint.id}/reply`, {
            onSuccess: () => reset(),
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
        <AdminLayout>
            <div className="max-w-3xl mx-auto">
                <div className="mb-6">
                    <Link
                        href="/admin/complaints"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-teal-700 transition"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                        </svg>
                        Kembali ke Daftar Keluhan
                    </Link>
                </div>

                <div className="mb-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-teal-700 mb-1">
                        Tindak Lanjut Tiket
                    </p>
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                        Balas Keluhan / Saran
                    </h1>
                </div>

                <div className="space-y-6">
                    {/* Kartu Detail Keluhan Pelanggan */}
                    <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
                        <div className="flex flex-wrap items-start justify-between gap-3 pb-4 mb-4 border-b border-slate-100">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center text-xs font-bold shrink-0">
                                    {getInitials(complaint.user_name)}
                                </div>
                                <div>
                                    <p className="font-bold text-sm text-slate-900">
                                        {complaint.user_name}
                                    </p>
                                    <p className="text-xs text-slate-400">
                                        Dikirim pada {complaint.created_at}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-2">
                                <span
                                    className={`px-2.5 py-0.5 rounded-md text-[11px] font-semibold uppercase tracking-wide ${
                                        complaint.type === 'keluhan'
                                            ? 'bg-rose-50 text-rose-700 border border-rose-200/70'
                                            : 'bg-sky-50 text-sky-700 border border-sky-200/70'
                                    }`}
                                >
                                    {complaint.type}
                                </span>
                                {complaint.service_name && (
                                    <span className="px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-slate-100 text-slate-600">
                                        {complaint.service_name}
                                    </span>
                                )}
                            </div>
                        </div>

                        <h2 className="text-base font-bold text-slate-900 mb-2">
                            {complaint.subject}
                        </h2>
                        <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                            {complaint.message}
                        </p>
                    </div>

                    {/* Riwayat Balasan Sebelumnya */}
                    {complaint.replies.length > 0 && (
                        <div className="space-y-3">
                            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                                Riwayat Tanggapan Admin ({complaint.replies.length})
                            </h2>
                            {complaint.replies.map((item) => (
                                <div
                                    key={item.id}
                                    className="rounded-2xl bg-teal-50/60 border border-teal-200/80 p-5"
                                >
                                    <div className="flex items-center justify-between gap-2 mb-2">
                                        <div className="flex items-center gap-2">
                                            <span className="w-6 h-6 rounded-full bg-teal-700 text-white text-[10px] font-bold flex items-center justify-center">
                                                7S
                                            </span>
                                            <span className="text-xs font-bold text-slate-900">
                                                {item.admin_name}
                                            </span>
                                            <span className="text-[10px] font-semibold bg-teal-100 text-teal-800 px-1.5 py-0.5 rounded">
                                                Admin
                                            </span>
                                        </div>
                                        <span className="text-xs text-slate-400">
                                            {item.created_at}
                                        </span>
                                    </div>
                                    <p className="text-sm text-slate-700 leading-relaxed pl-8 whitespace-pre-line">
                                        {item.reply}
                                    </p>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Form Tulis Balasan */}
                    <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">
                                    Tulis Balasan Admin
                                </label>
                                <textarea
                                    rows="5"
                                    value={data.reply}
                                    onChange={(e) => setData('reply', e.target.value)}
                                    placeholder="Tuliskan tanggapan atau solusi untuk pelanggan..."
                                    className="w-full rounded-xl border border-slate-300 bg-slate-50/40 focus:bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15 focus:outline-none transition"
                                    required
                                />
                                {errors.reply && (
                                    <p className="mt-1.5 text-xs text-red-600">{errors.reply}</p>
                                )}
                            </div>

                            <div className="flex justify-end">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full sm:w-auto rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold px-6 py-2.5 text-sm transition disabled:opacity-50 cursor-pointer shadow-xs"
                                >
                                    {processing ? 'Mengirim Balasan...' : 'Kirim Balasan'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}