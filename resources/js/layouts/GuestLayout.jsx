import { usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function GuestLayout({ children, title, subtitle }) {
    const LOGO_SRC = '/images/logo.png';
    const { flash } = usePage().props;
    const [logoError, setLogoError] = useState(false);

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center px-4 py-10">
            <div className="w-full max-w-4xl bg-white border border-slate-200/80 rounded-2xl shadow-[0_10px_30px_rgba(15,23,42,0.05)] overflow-hidden grid grid-cols-1 md:grid-cols-12">
                {/* Panel Kiri: Identitas Brand */}
                <div className="md:col-span-5 bg-gradient-to-br from-teal-800 via-teal-700 to-slate-900 text-white p-7 sm:p-9 flex flex-col justify-between">
                    <div>
                        <div className="flex items-center gap-3 mb-8">
                            {!logoError ? (
                                <div className="bg-white p-1.5 rounded-xl shadow-xs shrink-0">
                                    <img
                                        src={LOGO_SRC}
                                        alt="Logo CV Seven Smarts Indonesia"
                                        onError={() => setLogoError(true)}
                                        className="h-8 w-auto object-contain"
                                    />
                                </div>
                            ) : (
                                <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/25 text-white flex items-center justify-center font-bold text-sm shrink-0">
                                    7S
                                </div>
                            )}
                            <div className="leading-tight">
                                <span className="block font-bold text-base tracking-tight">
                                    Seven Smarts
                                </span>
                                <span className="block text-[11px] text-teal-100/80">
                                    CV Seven Smarts Indonesia
                                </span>
                            </div>
                        </div>

                        <h2 className="text-xl sm:text-2xl font-bold leading-snug tracking-tight">
                            Portal Layanan &amp; Feedback Pelanggan
                        </h2>
                        <p className="text-xs sm:text-sm text-teal-100/85 leading-relaxed mt-3">
                            Sampaikan rating, ulasan layanan, maupun keluhan dan saran Anda secara langsung untuk meningkatkan kualitas layanan kami.
                        </p>
                    </div>

                    <div className="hidden md:block pt-8 mt-8 border-t border-white/15 space-y-2.5 text-xs text-teal-100/90">
                        <div className="flex items-center gap-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-teal-300 shrink-0" />
                            <span>Penilaian &amp; ulasan transparan per layanan</span>
                        </div>
                        <div className="flex items-center gap-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-teal-300 shrink-0" />
                            <span>Pengajuan keluhan &amp; saran terpantau</span>
                        </div>
                        <div className="flex items-center gap-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-teal-300 shrink-0" />
                            <span>Tanggapan resmi langsung dari tim admin</span>
                        </div>
                    </div>
                </div>

                {/* Panel Kanan: Area Form */}
                <div className="md:col-span-7 p-7 sm:p-10 flex flex-col justify-center">
                    <div className="mb-6">
                        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                            {title}
                        </h1>
                        {subtitle && (
                            <p className="text-sm text-slate-500 mt-1">
                                {subtitle}
                            </p>
                        )}
                    </div>

                    {flash?.success && (
                        <div className="mb-5 flex items-center gap-2.5 rounded-xl bg-emerald-50 border border-emerald-200/80 px-3.5 py-3 text-xs text-emerald-900">
                            <svg className="w-4 h-4 text-emerald-600 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>{flash.success}</span>
                        </div>
                    )}

                    {flash?.error && (
                        <div className="mb-5 flex items-center gap-2.5 rounded-xl bg-red-50 border border-red-200/80 px-3.5 py-3 text-xs text-red-900">
                            <svg className="w-4 h-4 text-red-600 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                            </svg>
                            <span>{flash.error}</span>
                        </div>
                    )}

                    {children}
                </div>
            </div>

            <p className="mt-6 text-xs text-slate-400 text-center">
                © {new Date().getFullYear()} CV Seven Smarts Indonesia · Customer Feedback &amp; Rating System
            </p>
        </div>
    );
}