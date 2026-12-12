import { useForm } from '@inertiajs/react';
import PelangganLayout from '../../../layouts/PelangganLayout';

export default function Create({ services }) {
    const { data, setData, post, processing, errors } = useForm({
        type: 'keluhan',
        service_id: '',
        subject: '',
        message: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/complaints');
    };

    return (
        <PelangganLayout>
            <div className="max-w-2xl mx-auto">
                <div className="mb-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-teal-700 mb-1">
                        Pusat Bantuan &amp; Masukan
                    </p>
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                        Kirim Keluhan atau Saran
                    </h1>
                    <p className="text-sm text-slate-500 mt-1">
                        Tim CV Seven Smarts Indonesia akan meninjau dan membalas pesan Anda melalui halaman Riwayat Keluhan.
                    </p>
                </div>

                <div className="bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-8 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Pilihan Jenis Interaktif */}
                        <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2.5">
                                Jenis Penyampaian
                            </label>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <button
                                    type="button"
                                    onClick={() => setData('type', 'keluhan')}
                                    className={`text-left rounded-xl border p-4 transition cursor-pointer ${
                                        data.type === 'keluhan'
                                            ? 'border-teal-600 bg-teal-50/50 ring-2 ring-teal-600/15'
                                            : 'border-slate-200 hover:border-slate-300 bg-white'
                                    }`}
                                >
                                    <div className="flex items-center justify-between mb-1">
                                        <span className="font-bold text-sm text-slate-900">
                                            Keluhan Layanan
                                        </span>
                                        <span
                                            className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                                                data.type === 'keluhan'
                                                    ? 'border-teal-600 bg-teal-600'
                                                    : 'border-slate-300'
                                            }`}
                                        >
                                            {data.type === 'keluhan' && (
                                                <span className="w-1.5 h-1.5 rounded-full bg-white" />
                                            )}
                                        </span>
                                    </div>
                                    <p className="text-xs text-slate-500">
                                        Laporkan kendala teknis atau ketidakpuasan layanan.
                                    </p>
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setData('type', 'saran')}
                                    className={`text-left rounded-xl border p-4 transition cursor-pointer ${
                                        data.type === 'saran'
                                            ? 'border-teal-600 bg-teal-50/50 ring-2 ring-teal-600/15'
                                            : 'border-slate-200 hover:border-slate-300 bg-white'
                                    }`}
                                >
                                    <div className="flex items-center justify-between mb-1">
                                        <span className="font-bold text-sm text-slate-900">
                                            Saran &amp; Masukan
                                        </span>
                                        <span
                                            className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                                                data.type === 'saran'
                                                    ? 'border-teal-600 bg-teal-600'
                                                    : 'border-slate-300'
                                            }`}
                                        >
                                            {data.type === 'saran' && (
                                                <span className="w-1.5 h-1.5 rounded-full bg-white" />
                                            )}
                                        </span>
                                    </div>
                                    <p className="text-xs text-slate-500">
                                        Kirim ide peningkatan fitur maupun kualitas kerja sama.
                                    </p>
                                </button>
                            </div>
                            {errors.type && (
                                <p className="mt-1.5 text-xs text-red-600">{errors.type}</p>
                            )}
                        </div>

                        {/* Layanan Terkait */}
                        <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                                Layanan Terkait <span className="text-slate-400 font-normal">(Opsional)</span>
                            </label>
                            <select
                                value={data.service_id}
                                onChange={(e) => setData('service_id', e.target.value)}
                                className="w-full rounded-xl border border-slate-300 bg-slate-50/40 focus:bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15 focus:outline-none transition"
                            >
                                <option value="">Umum — Tidak terkait layanan tertentu</option>
                                {services.map((service) => (
                                    <option key={service.id} value={service.id}>
                                        {service.name}
                                    </option>
                                ))}
                            </select>
                            {errors.service_id && (
                                <p className="mt-1.5 text-xs text-red-600">{errors.service_id}</p>
                            )}
                        </div>

                        {/* Subjek */}
                        <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                                Subjek
                            </label>
                            <input
                                type="text"
                                value={data.subject}
                                onChange={(e) => setData('subject', e.target.value)}
                                placeholder="Ringkasan singkat keluhan atau saran Anda"
                                className="w-full rounded-xl border border-slate-300 bg-slate-50/40 focus:bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15 focus:outline-none transition"
                                required
                            />
                            {errors.subject && (
                                <p className="mt-1.5 text-xs text-red-600">{errors.subject}</p>
                            )}
                        </div>

                        {/* Pesan */}
                        <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                                Detail Pesan
                            </label>
                            <textarea
                                rows="5"
                                value={data.message}
                                onChange={(e) => setData('message', e.target.value)}
                                placeholder="Tuliskan kronologi, detail kendala, atau saran secara lengkap..."
                                className="w-full rounded-xl border border-slate-300 bg-slate-50/40 focus:bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15 focus:outline-none transition"
                                required
                            />
                            {errors.message && (
                                <p className="mt-1.5 text-xs text-red-600">{errors.message}</p>
                            )}
                        </div>

                        <div className="pt-2 flex items-center justify-end gap-3">
                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full sm:w-auto rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold px-6 py-2.5 text-sm transition disabled:opacity-50 cursor-pointer shadow-xs"
                            >
                                {processing ? 'Mengirim Pesan...' : 'Kirim Sekarang'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </PelangganLayout>
    );
}