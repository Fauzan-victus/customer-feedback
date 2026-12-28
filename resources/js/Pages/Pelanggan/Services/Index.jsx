import { Link, usePage } from '@inertiajs/react';
import PelangganLayout from '../../../Layouts/PelangganLayout';

function StarRatingDisplay({ average }) {
    const rounded = Math.round(average);
    return (
        <div className="flex items-center gap-1" aria-label={`Rating ${average} dari 5`}>
            {[1, 2, 3, 4, 5].map((star) => (
                <svg
                    key={star}
                    className={`w-4 h-4 ${
                        star <= rounded ? 'text-amber-400 fill-amber-400' : 'text-slate-200 fill-slate-200'
                    }`}
                    viewBox="0 0 20 20"
                >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
            ))}
        </div>
    );
}

export default function Index({
    services = [],
    userReviews = [],
    complaintStats = { total: 0, menunggu: 0, dibalas: 0 },
    recentComplaints = [],
}) {
    const { auth } = usePage().props;
    const eligibleServices = services.filter((service) => service.can_review);
    const eligibleCount = eligibleServices.length;
    const reviewedEligibleCount = eligibleServices.filter((service) => service.has_reviewed).length;
    const progressPercent = eligibleCount > 0 ? Math.round((reviewedEligibleCount / eligibleCount) * 100) : 0;

    return (
        <PelangganLayout>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
                {/* KOLOM KIRI (70%): Banner Sambutan + Grid Katalog Layanan 2x2 */}
                <div className="lg:col-span-8 space-y-6">
                    <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.03)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-teal-700 mb-1">
                                Katalog Layanan
                            </p>
                            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                                Halo, {auth?.user?.name}
                            </h1>
                            <p className="text-sm text-slate-500 mt-1">
                                Anda dapat memberi rating dan ulasan pada layanan yang terdaftar untuk akun Anda.
                            </p>
                        </div>

                        <div className="shrink-0 bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-3 text-left sm:text-right">
                            <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                                Layanan Dinilai
                            </span>
                            <span className="text-lg font-bold text-slate-900 tabular-nums">
                                {reviewedEligibleCount}{' '}
                                <span className="text-sm font-normal text-slate-400">/ {eligibleCount}</span>
                            </span>
                        </div>
                    </div>

                    {services.length === 0 ? (
                        <div className="bg-white border border-slate-200/80 rounded-2xl p-12 text-center">
                            <p className="text-slate-500 text-sm">Belum ada layanan yang tersedia saat ini.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            {services.map((service) => (
                                <div
                                    key={service.id}
                                    className={`group bg-white border rounded-2xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.03)] transition-all duration-200 flex flex-col justify-between ${
                                        service.can_review
                                            ? 'border-slate-200/80 hover:border-slate-300 hover:shadow-md'
                                            : 'border-slate-200/60 bg-slate-50/40'
                                    }`}
                                >
                                    <div>
                                        <div className="flex items-start justify-between gap-3 mb-3">
                                            <h2 className="text-base font-bold text-slate-900 leading-snug group-hover:text-teal-800 transition-colors">
                                                {service.name}
                                            </h2>
                                            {!service.can_review ? (
                                                <span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-slate-100 text-slate-500 border border-slate-200 px-2.5 py-0.5 text-[11px] font-medium">
                                                    <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                                                    </svg>
                                                    Terkunci
                                                </span>
                                            ) : service.has_reviewed ? (
                                                <span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20 px-2.5 py-0.5 text-[11px] font-semibold">
                                                    <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                                    </svg>
                                                    {service.user_rating} ★
                                                </span>
                                            ) : (
                                                <span className="shrink-0 rounded-full bg-teal-50 text-teal-800 ring-1 ring-inset ring-teal-600/20 px-2.5 py-0.5 text-[11px] font-semibold">
                                                    Siap dinilai
                                                </span>
                                            )}
                                        </div>

                                        <p className="text-sm text-slate-600 leading-relaxed mb-6 line-clamp-3">
                                            {service.description}
                                        </p>
                                    </div>

                                    <div className="pt-4 border-t border-slate-100">
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="flex items-center gap-2">
                                                <StarRatingDisplay average={service.average_rating} />
                                                <span className="text-sm font-bold text-slate-900 tabular-nums">
                                                    {service.review_count > 0 ? service.average_rating : '0.0'}
                                                </span>
                                            </div>
                                            <span className="text-xs text-slate-500">
                                                {service.review_count} ulasan
                                            </span>
                                        </div>

                                        <Link
                                            href={`/services/${service.id}`}
                                            className={`flex items-center justify-center gap-2 w-full rounded-xl font-semibold py-2.5 px-4 text-sm transition ${
                                                !service.can_review
                                                    ? 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200'
                                                    : service.has_reviewed
                                                      ? 'bg-slate-100 hover:bg-slate-200/80 text-slate-800 border border-slate-200/80'
                                                      : 'bg-teal-700 hover:bg-teal-800 text-white shadow-xs'
                                            }`}
                                        >
                                            <span>
                                                {!service.can_review
                                                    ? 'Lihat Ulasan'
                                                    : service.has_reviewed
                                                      ? 'Edit Ulasan'
                                                      : 'Beri Rating & Ulasan'}
                                            </span>
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                                            </svg>
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* KOLOM KANAN (30% Sticky): Ringkasan Akun & Aktivitas Pelanggan */}
                <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
                    <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
                        <div className="flex items-center justify-between mb-2">
                            <h2 className="font-bold text-slate-900 text-sm">
                                Penilaian Anda
                            </h2>
                            <span className="text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200/70 px-2.5 py-0.5 rounded-full tabular-nums">
                                {progressPercent}%
                            </span>
                        </div>

                        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden mb-4">
                            <div
                                className="h-full bg-teal-600 rounded-full transition-all duration-300"
                                style={{ width: `${progressPercent}%` }}
                            />
                        </div>

                        {eligibleCount === 0 ? (
                            <p className="text-xs text-slate-500 bg-slate-50 border border-slate-200/70 rounded-xl p-3.5 leading-relaxed">
                                Belum ada layanan yang dihubungkan ke akun Anda. Hubungi admin jika Anda pernah menggunakan layanan kami.
                            </p>
                        ) : userReviews.length === 0 ? (
                            <p className="text-xs text-slate-500 bg-slate-50 border border-slate-200/70 rounded-xl p-3.5 leading-relaxed">
                                Anda memiliki {eligibleCount} layanan yang dapat dinilai. Pilih kartu berlabel &ldquo;Siap dinilai&rdquo; untuk mulai mengulas.
                            </p>
                        ) : (
                            <div className="space-y-2.5">
                                {userReviews.map((rev) => (
                                    <Link
                                        key={rev.id}
                                        href={`/services/${rev.service_id}`}
                                        className="block rounded-xl border border-slate-200/80 hover:border-teal-600/40 bg-slate-50/50 hover:bg-slate-50 p-3 transition group"
                                    >
                                        <div className="flex items-center justify-between gap-2 mb-1">
                                            <span className="text-xs font-semibold text-slate-900 truncate group-hover:text-teal-800">
                                                {rev.service_name}
                                            </span>
                                            <span className="shrink-0 inline-flex items-center gap-0.5 text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-200/70 px-2 py-0.5 rounded-md">
                                                {rev.rating}.0 ★
                                            </span>
                                        </div>
                                        <p className="text-xs text-slate-500 line-clamp-1">
                                            &ldquo;{rev.comment}&rdquo;
                                        </p>
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
                        <div className="flex items-center justify-between mb-3">
                            <h2 className="font-bold text-slate-900 text-sm">
                                Keluhan &amp; Saran Saya
                            </h2>
                            <Link
                                href="/complaints/history"
                                className="text-xs font-semibold text-teal-700 hover:underline"
                            >
                                Lihat Semua
                            </Link>
                        </div>

                        <div className="grid grid-cols-3 gap-2 mb-4">
                            <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-2.5 text-center">
                                <span className="block text-base font-bold text-slate-900 tabular-nums">
                                    {complaintStats.total}
                                </span>
                                <span className="text-[11px] text-slate-500">Total</span>
                            </div>
                            <div className="rounded-xl bg-amber-50/70 border border-amber-200/70 p-2.5 text-center">
                                <span className="block text-base font-bold text-amber-800 tabular-nums">
                                    {complaintStats.menunggu}
                                </span>
                                <span className="text-[11px] text-amber-700">Menunggu</span>
                            </div>
                            <div className="rounded-xl bg-emerald-50/70 border border-emerald-200/70 p-2.5 text-center">
                                <span className="block text-base font-bold text-emerald-800 tabular-nums">
                                    {complaintStats.dibalas}
                                </span>
                                <span className="text-[11px] text-emerald-700">Dibalas</span>
                            </div>
                        </div>

                        {recentComplaints.length === 0 ? (
                            <p className="text-xs text-slate-500 bg-slate-50 border border-slate-200/70 rounded-xl p-3.5 mb-4 leading-relaxed">
                                Punya kendala teknis atau ide peningkatan layanan? Sampaikan langsung ke tim kami.
                            </p>
                        ) : (
                            <div className="space-y-2.5 mb-4">
                                {recentComplaints.map((item) => (
                                    <Link
                                        key={item.id}
                                        href="/complaints/history"
                                        className="block rounded-xl border border-slate-200/80 hover:border-slate-300 bg-slate-50/50 p-3 transition"
                                    >
                                        <div className="flex items-center justify-between gap-2 mb-1">
                                            <span
                                                className={`px-2 py-0.5 rounded text-[10px] font-semibold uppercase ${
                                                    item.type === 'keluhan'
                                                        ? 'bg-rose-50 text-rose-700 border border-rose-200/70'
                                                        : 'bg-sky-50 text-sky-700 border border-sky-200/70'
                                                }`}
                                            >
                                                {item.type}
                                            </span>
                                            <span
                                                className={`text-[11px] font-semibold capitalize ${
                                                    item.status === 'dibalas'
                                                        ? 'text-emerald-700'
                                                        : 'text-amber-700'
                                                }`}
                                            >
                                                ● {item.status}
                                            </span>
                                        </div>
                                        <p className="text-xs font-semibold text-slate-800 line-clamp-1">
                                            {item.subject}
                                        </p>
                                        <p className="text-[11px] text-slate-400 mt-0.5">
                                            {item.created_at}
                                        </p>
                                    </Link>
                                ))}
                            </div>
                        )}

                        <Link
                            href="/complaints/create"
                            className="flex items-center justify-center gap-1.5 w-full rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 font-semibold py-2.5 px-4 text-xs transition"
                        >
                            <span>+ Tulis Keluhan atau Saran</span>
                        </Link>
                    </div>
                </aside>
            </div>
        </PelangganLayout>
    );
}