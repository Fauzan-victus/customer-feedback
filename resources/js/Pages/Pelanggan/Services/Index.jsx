import { Link } from '@inertiajs/react';
import PelangganLayout from '../../../layouts/PelangganLayout';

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

export default function Index({ services }) {
    return (
        <PelangganLayout>
            {/* Header Section */}
            <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-teal-700 mb-1">
                        Katalog Layanan
                    </p>
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                        Layanan CV Seven Smarts Indonesia
                    </h1>
                    <p className="text-sm text-slate-500 mt-1">
                        Pilih layanan yang pernah Anda gunakan untuk memberikan penilaian dan ulasan.
                    </p>
                </div>
                <div className="text-xs font-medium text-slate-500 bg-white border border-slate-200/80 px-3.5 py-2 rounded-lg self-start sm:self-auto">
                    Total {services.length} layanan tersedia
                </div>
            </div>

            {services.length === 0 ? (
                <div className="bg-white border border-slate-200/80 rounded-2xl p-12 text-center">
                    <p className="text-slate-500 text-sm">Belum ada layanan yang tersedia saat ini.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service) => (
                        <div
                            key={service.id}
                            className="group bg-white border border-slate-200/80 hover:border-slate-300 rounded-2xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.03)] hover:shadow-md transition-all duration-200 flex flex-col justify-between"
                        >
                            <div>
                                <div className="flex items-start justify-between gap-3 mb-3">
                                    <h2 className="text-base font-bold text-slate-900 leading-snug group-hover:text-teal-800 transition-colors">
                                        {service.name}
                                    </h2>
                                    {service.has_reviewed && (
                                        <span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20 px-2.5 py-0.5 text-[11px] font-semibold">
                                            <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                            </svg>
                                            Dinilai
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
                                        service.has_reviewed
                                            ? 'bg-slate-100 hover:bg-slate-200/80 text-slate-800 border border-slate-200/80'
                                            : 'bg-teal-700 hover:bg-teal-800 text-white shadow-xs'
                                    }`}
                                >
                                    <span>{service.has_reviewed ? 'Edit Ulasan' : 'Beri Rating & Ulasan'}</span>
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                                    </svg>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </PelangganLayout>
    );
}