import { Link } from '@inertiajs/react';
import PelangganLayout from '../../../layouts/PelangganLayout';

export default function History({ complaints }) {
    return (
        <PelangganLayout>
            <div className="max-w-4xl mx-auto">
                <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-teal-700 mb-1">
                            Tiket &amp; Tanggapan
                        </p>
                        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                            Riwayat Keluhan dan Balasan
                        </h1>
                        <p className="text-sm text-slate-500 mt-1">
                            Pantau status penanganan keluhan serta tanggapan resmi dari tim admin.
                        </p>
                    </div>

                    <Link
                        href="/complaints/create"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold px-4 py-2.5 text-sm transition shadow-xs self-start sm:self-auto"
                    >
                        <span>+ Kirim Keluhan / Saran</span>
                    </Link>
                </div>

                {complaints.length === 0 ? (
                    <div className="bg-white border border-slate-200/80 rounded-2xl p-12 text-center">
                        <p className="text-sm font-semibold text-slate-700">
                            Belum ada riwayat keluhan atau saran
                        </p>
                        <p className="text-xs text-slate-400 mt-1 mb-5">
                            Pesan yang Anda kirim akan muncul di halaman ini beserta balasan dari admin.
                        </p>
                        <Link
                            href="/complaints/create"
                            className="inline-block rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-4 py-2.5 transition"
                        >
                            Buat Pesan Pertama
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {complaints.map((item) => (
                            <div
                                key={item.id}
                                className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.03)]"
                            >
                                {/* Header Tiket */}
                                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                                    <div>
                                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                                            <span
                                                className={`px-2.5 py-0.5 rounded-md text-[11px] font-semibold uppercase tracking-wide ${
                                                    item.type === 'keluhan'
                                                        ? 'bg-rose-50 text-rose-700 border border-rose-200/70'
                                                        : 'bg-sky-50 text-sky-700 border border-sky-200/70'
                                                }`}
                                            >
                                                {item.type}
                                            </span>
                                            {item.service_name && (
                                                <span className="px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-slate-100 text-slate-600">
                                                    {item.service_name}
                                                </span>
                                            )}
                                            <span className="text-xs text-slate-400">
                                                · {item.created_at}
                                            </span>
                                        </div>
                                        <h2 className="text-base font-bold text-slate-900">
                                            {item.subject}
                                        </h2>
                                    </div>

                                    <span
                                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold capitalize ${
                                            item.status === 'dibalas'
                                                ? 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20'
                                                : 'bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-600/20'
                                        }`}
                                    >
                                        <span
                                            className={`w-1.5 h-1.5 rounded-full ${
                                                item.status === 'dibalas'
                                                    ? 'bg-emerald-500'
                                                    : 'bg-amber-500'
                                            }`}
                                        />
                                        {item.status === 'dibalas' ? 'Sudah Dibalas' : 'Menunggu'}
                                    </span>
                                </div>

                                <p className="text-sm text-slate-600 leading-relaxed">
                                    {item.message}
                                </p>

                                {/* Bagian Balasan Admin */}
                                {item.replies.length === 0 ? (
                                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-400">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        <span>Menunggu tanggapan dari tim admin</span>
                                    </div>
                                ) : (
                                    <div className="mt-5 pt-4 border-t border-slate-100 space-y-3">
                                        {item.replies.map((reply) => (
                                            <div
                                                key={reply.id}
                                                className="rounded-xl bg-slate-50 border border-slate-200/80 p-4"
                                            >
                                                <div className="flex items-center justify-between gap-2 mb-1.5">
                                                    <div className="flex items-center gap-2">
                                                        <span className="w-6 h-6 rounded-full bg-teal-700 text-white text-[10px] font-bold flex items-center justify-center">
                                                            7S
                                                        </span>
                                                        <span className="text-xs font-bold text-slate-800">
                                                            {reply.admin_name}
                                                        </span>
                                                        <span className="text-[10px] font-semibold bg-teal-100 text-teal-800 px-1.5 py-0.5 rounded">
                                                            Admin
                                                        </span>
                                                    </div>
                                                    <span className="text-[11px] text-slate-400">
                                                        {reply.created_at}
                                                    </span>
                                                </div>
                                                <p className="text-sm text-slate-700 leading-relaxed pl-8">
                                                    {reply.reply}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </PelangganLayout>
    );
}