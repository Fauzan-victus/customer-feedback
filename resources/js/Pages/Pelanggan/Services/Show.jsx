import { Link, useForm } from '@inertiajs/react';
import PelangganLayout from '../../../Layouts/PelangganLayout';

export default function Show({ service, userReview, reviews }) {
    const isEditing = Boolean(userReview);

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

    return (
        <PelangganLayout>
            <div className="mb-4">
                <Link
                    href="/services"
                    className="text-sm text-teal-700 hover:underline font-medium"
                >
                    ← Kembali ke Daftar Layanan
                </Link>
            </div>

            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-800 mb-2">
                    Detail Layanan: {service.name}
                </h1>
                <p className="text-gray-600 text-sm">{service.description}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                {/* Kolom Kiri: Form Beri / Edit Rating & Ulasan */}
                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                    <h2 className="text-lg font-bold text-gray-800 mb-2">
                        {isEditing ? 'Edit Rating & Ulasan Anda' : 'Beri Rating & Ulasan'}
                    </h2>

                    {isEditing && (
                        <p className="text-xs text-teal-700 bg-teal-50 border border-teal-200 rounded-lg px-3 py-2 mb-4">
                            Anda sudah menilai layanan ini. Silakan ubah bintang atau ulasan di bawah jika ingin memperbaruinya.
                        </p>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Bintang:
                            </label>
                            <div className="flex items-center gap-2">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <button
                                        key={star}
                                        type="button"
                                        onClick={() => setData('rating', star)}
                                        className={`text-3xl transition cursor-pointer ${
                                            star <= data.rating
                                                ? 'text-amber-400'
                                                : 'text-gray-300 hover:text-amber-300'
                                        }`}
                                    >
                                        ★
                                    </button>
                                ))}
                                {data.rating > 0 && (
                                    <span className="text-sm text-gray-600 ml-2">
                                        ({data.rating} / 5)
                                    </span>
                                )}
                            </div>
                            {errors.rating && (
                                <p className="mt-1 text-xs text-red-600">{errors.rating}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Ulasan
                            </label>
                            <textarea
                                rows="4"
                                value={data.comment}
                                onChange={(e) => setData('comment', e.target.value)}
                                placeholder="Tulis ulasan Anda..."
                                className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm focus:border-teal-500 focus:outline-none"
                                required
                            />
                            {errors.comment && (
                                <p className="mt-1 text-xs text-red-600">{errors.comment}</p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className={`rounded-lg text-white font-semibold px-6 py-2.5 text-sm transition disabled:opacity-50 cursor-pointer ${
                                isEditing
                                    ? 'bg-amber-500 hover:bg-amber-600'
                                    : 'bg-teal-600 hover:bg-teal-700'
                            }`}
                        >
                            {processing
                                ? 'Menyimpan...'
                                : isEditing
                                  ? 'Simpan Perubahan'
                                  : 'Kirim'}
                        </button>
                    </form>
                </div>

                {/* Kolom Kanan: Daftar Ulasan Pelanggan */}
                <div>
                    <h2 className="text-lg font-bold text-gray-800 mb-4">
                        Ulasan Pelanggan ({service.review_count})
                    </h2>

                    {reviews.length === 0 ? (
                        <div className="bg-white border border-gray-200 rounded-xl p-6 text-sm text-gray-500">
                            Belum ada ulasan untuk layanan ini.
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {reviews.map((review) => (
                                <div
                                    key={review.id}
                                    className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm"
                                >
                                    <div className="flex items-center justify-between mb-1">
                                        <span className="font-bold text-sm text-gray-800">
                                            {review.user_name}
                                        </span>
                                        <span className="text-amber-400 text-sm">
                                            {'★'.repeat(review.rating)}
                                            {'☆'.repeat(5 - review.rating)}
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-600">{review.comment}</p>
                                    <p className="text-xs text-gray-400 mt-2">
                                        {review.created_at}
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