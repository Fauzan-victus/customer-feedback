import { Link, useForm } from '@inertiajs/react';
import { useState } from 'react';
import PelangganLayout from '../../../Layouts/PelangganLayout';

const RATING_LABELS = {
    1: 'Sangat Kurang',
    2: 'Kurang',
    3: 'Cukup',
    4: 'Memuaskan',
    5: 'Sangat Memuaskan',
};

export default function Show({ service, canReview = false, userReview, reviews }) {
    const isEditing = Boolean(userReview);
    const [hoveredStar, setHoveredStar] = useState(0);

    const { data, setData, post, put, processing, errors } = useForm({
        rating: userReview?.rating || 0,
        comment: userReview?.comment || '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isEditing) {
            put(`/services/${service.id}/reviews`);
        } else {
            post(`/services/${service.id}/reviews`);
        }
    };

    const getInitials = (name = '') =>
        name
            .split(' ')
            .slice(0, 2)
            .map((part) => part[0])
            .join('')
            .toUpperCase();

    const activeStarValue = hoveredStar || data.rating;

    return (
        <PelangganLayout>
            <div className="mb-6">
                <Link
                    href="/services"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-teal-700 transition"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                    </svg>
                    Kembali ke Daftar Layanan
                </Link>
            </div>

            <div className="bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-8 shadow-[0_1px_3px_rgba(15,23,42,0.03)] mb-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="max-w-2xl">
                        <span className="inline-block text-xs font-semibold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-md mb-2">
                            Detail Layanan
                        </span>
                        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                            {service.name}
                        </h1>
                        <p className="text-sm text-slate-600 leading-relaxed mt-2">
                            {service.description}
                        </p>
                    </div>

                    <div className="shrink-0 flex items-center gap-4 bg-slate-50 border border-slate-200/80 rounded-xl px-5 py-4">
                        <div className="text-3xl font-bold text-slate-900 tabular-nums">
                            {service.review_count > 0 ? service.average_rating : '0.0'}
                            <span className="text-sm font-normal text-slate-400"> / 5</span>
                        </div>
                        <div className="border-l border-slate-200 pl-4">
                            <div className="flex items-center gap-0.5 text-amber-400">
                                {[1, 2, 3, 4, 5].map((s) => (
                                    <svg
                                        key={s}
                                        className={`w-4 h-4 ${
                                            s <= Math.round(service.average_rating)
                                                ? 'fill-amber-400 text-amber-400'
                                                : 'fill-slate-200 text-slate-200'
                                        }`}
                                        viewBox="0 0 20 20"
                                    >
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                            </div>
                            <p className="text-xs text-slate-500 mt-1">
                                Berdasarkan {service.review_count} ulasan
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Kolom Kiri: Form Rating atau Notice Terkunci */}
                <div className="lg:col-span-5 lg:sticky lg:top-24 bg-white border border-slate-200/80 rounded-2xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
                    {!canReview ? (
                        <div className="text-center py-4">
                            <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-500 flex items-center justify-center mx-auto mb-4">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                                </svg>
                            </div>
                            <h2 className="text-base font-bold text-slate-900">
                                Akses Ulasan Terbatas
                            </h2>
                            <p className="text-xs text-slate-500 leading-relaxed mt-2 mb-5">
                                Hanya pelanggan yang telah menggunakan layanan ini yang dapat memberikan rating dan ulasan. Jika Anda pernah memakai layanan ini, silakan hubungi admin CV Seven Smarts Indonesia.
                            </p>
                            <Link
                                href="/services"
                                className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 font-semibold px-4 py-2 text-xs transition"
                            >
                                Kembali ke Katalog
                            </Link>
                        </div>
                    ) : (
                        <>
                            <h2 className="text-lg font-bold text-slate-900">
                                {isEditing ? 'Perbarui Penilaian Anda' : 'Beri Rating & Ulasan'}
                            </h2>
                            <p className="text-xs text-slate-500 mt-1 mb-5">
                                {isEditing
                                    ? 'Ubah jumlah bintang atau komentar ulasan Anda di bawah ini.'
                                    : 'Masukan Anda membantu kami meningkatkan kualitas layanan.'}
                            </p>

                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div>
                                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">
                                        Tingkat Kepuasan
                                    </label>
                                    <div
                                        className="flex items-center gap-1.5"
                                        onMouseLeave={() => setHoveredStar(0)}
                                    >
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <button
                                                key={star}
                                                type="button"
                                                onMouseEnter={() => setHoveredStar(star)}
                                                onClick={() => setData('rating', star)}
                                                className="p-1 transition-transform hover:scale-110 focus:outline-none cursor-pointer"
                                            >
                                                <svg
                                                    className={`w-8 h-8 transition-colors ${
                                                        star <= activeStarValue
                                                            ? 'text-amber-400 fill-amber-400'
                                                            : 'text-slate-200 fill-slate-200 hover:text-amber-200'
                                                    }`}
                                                    viewBox="0 0 20 20"
                                                >
                                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                </svg>
                                            </button>
                                        ))}
                                        {activeStarValue > 0 && (
                                            <span className="ml-2 text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200/80 px-2.5 py-1 rounded-full">
                                                {activeStarValue}/5 · {RATING_LABELS[activeStarValue]}
                                            </span>
                                        )}
                                    </div>
                                    {errors.rating && (
                                        <p className="mt-1.5 text-xs text-red-600">{errors.rating}</p>
                                    )}
                                </div>

                                <div>
                                    <div className="flex items-center justify-between mb-1.5">
                                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                                            Ulasan Tertulis
                                        </label>
                                        <span className="text-[11px] text-slate-400 tabular-nums">
                                            {data.comment.length}/1000
                                        </span>
                                    </div>
                                    <textarea
                                        rows="4"
                                        maxLength={1000}
                                        value={data.comment}
                                        onChange={(e) => setData('comment', e.target.value)}
                                        placeholder="Ceritakan pengalaman Anda menggunakan layanan ini..."
                                        className="w-full rounded-xl border border-slate-300 bg-slate-50/40 focus:bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15 focus:outline-none transition"
                                        required
                                    />
                                    {errors.comment && (
                                        <p className="mt-1.5 text-xs text-red-600">{errors.comment}</p>
                                    )}
                                </div>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className={`w-full rounded-xl text-white font-semibold py-2.5 px-5 text-sm transition disabled:opacity-50 cursor-pointer shadow-xs ${
                                        isEditing
                                            ? 'bg-slate-900 hover:bg-slate-800'
                                            : 'bg-teal-700 hover:bg-teal-800'
                                    }`}
                                >
                                    {processing
                                        ? 'Menyimpan...'
                                        : isEditing
                                          ? 'Simpan Perubahan'
                                          : 'Kirim Ulasan'}
                                </button>
                            </form>
                        </>
                    )}
                </div>

                {/* Kolom Kanan: Feed Ulasan Pelanggan */}
                <div className="lg:col-span-7 space-y-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-bold text-slate-900">
                            Ulasan Pelanggan
                        </h2>
                        <span className="text-xs font-semibold text-slate-500 bg-white border border-slate-200 px-3 py-1 rounded-full">
                            {service.review_count} Ulasan
                        </span>
                    </div>

                    {reviews.length === 0 ? (
                        <div className="bg-white border border-slate-200/80 rounded-2xl p-10 text-center">
                            <p className="text-sm font-medium text-slate-700">
                                Belum ada ulasan untuk layanan ini
                            </p>
                            <p className="text-xs text-slate-400 mt-1">
                                Jadilah pelanggan pertama yang membagikan pengalaman Anda.
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {reviews.map((review) => (
                                <div
                                    key={review.id}
                                    className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-[0_1px_2px_rgba(15,23,42,0.02)]"
                                >
                                    <div className="flex items-start justify-between gap-3 mb-3">
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-full bg-teal-50 border border-teal-100 text-teal-800 flex items-center justify-center text-xs font-bold shrink-0">
                                                {getInitials(review.user_name)}
                                            </div>
                                            <div>
                                                <p className="font-semibold text-sm text-slate-900">
                                                    {review.user_name}
                                                </p>
                                                <p className="text-xs text-slate-400">
                                                    {review.created_at}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="inline-flex items-center gap-1 rounded-lg bg-amber-50 border border-amber-200/70 px-2.5 py-1 text-xs font-bold text-amber-700">
                                            <span>{review.rating}.0</span>
                                            <svg className="w-3.5 h-3.5 fill-amber-400 text-amber-400" viewBox="0 0 20 20">
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                            </svg>
                                        </div>
                                    </div>

                                    <p className="text-sm text-slate-600 leading-relaxed">
                                        {review.comment}
                                    </p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </PelangganLayout>
    );
}