import { Link } from '@inertiajs/react';
import PelangganLayout from '../../../Layouts/PelangganLayout';

export default function Index({ services }) {
    const renderStars = (avg) => {
        const rounded = Math.round(avg);
        return (
            <div className="flex items-center gap-0.5 text-amber-400 text-lg">
                {[1, 2, 3, 4, 5].map((star) => (
                    <span key={star}>{star <= rounded ? '★' : '☆'}</span>
                ))}
            </div>
        );
    };

    return (
        <PelangganLayout>
            <h1 className="text-xl font-bold text-gray-800 mb-6">
                Daftar Layanan CV Seven Smarts Indonesia
            </h1>

            {services.length === 0 ? (
                <div className="bg-white border border-gray-200 rounded-xl p-8 text-center text-gray-500">
                    Belum ada layanan yang tersedia.
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {services.map((service) => (
                        <div
                            key={service.id}
                            className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm flex flex-col justify-between"
                        >
                            <div>
                                <div className="flex items-start justify-between gap-2 mb-2">
                                    <h2 className="text-lg font-bold text-gray-800">
                                        {service.name}
                                    </h2>
                                    {service.has_reviewed && (
                                        <span className="shrink-0 rounded-full bg-teal-100 text-teal-800 px-2.5 py-0.5 text-[11px] font-semibold">
                                            Sudah dinilai
                                        </span>
                                    )}
                                </div>
                                <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                                    {service.description}
                                </p>
                            </div>

                            <div>
                                <div className="flex items-center justify-between text-sm text-gray-700 mb-1">
                                    <span>Rata-rata:</span>
                                    {renderStars(service.average_rating)}
                                </div>
                                <p className="text-sm font-bold text-gray-800 mb-4">
                                    {service.average_rating} / 5{' '}
                                    <span className="font-normal text-gray-500">
                                        ({service.review_count} ulasan)
                                    </span>
                                </p>

                                <Link
                                    href={`/services/${service.id}`}
                                    className={`block w-full text-center rounded-lg font-semibold py-2.5 text-sm transition ${
                                        service.has_reviewed
                                            ? 'bg-amber-500 hover:bg-amber-600 text-white'
                                            : 'bg-teal-600 hover:bg-teal-700 text-white'
                                    }`}
                                >
                                    {service.has_reviewed ? 'Edit Rating' : 'Beri Rating'}
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </PelangganLayout>
    );
}