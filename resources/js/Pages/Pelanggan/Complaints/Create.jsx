import { useForm } from '@inertiajs/react';
import PelangganLayout from '../../../Layouts/PelangganLayout';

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
            <h1 className="text-xl font-bold text-gray-800 mb-6">
                Kirim Keluhan / Saran
            </h1>

            <div className="max-w-2xl bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Jenis
                            </label>
                            <select
                                value={data.type}
                                onChange={(e) => setData('type', e.target.value)}
                                className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm bg-white focus:border-teal-500 focus:outline-none"
                            >
                                <option value="keluhan">Keluhan</option>
                                <option value="saran">Saran</option>
                            </select>
                            {errors.type && (
                                <p className="mt-1 text-xs text-red-600">{errors.type}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Layanan (opsional)
                            </label>
                            <select
                                value={data.service_id}
                                onChange={(e) => setData('service_id', e.target.value)}
                                className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm bg-white focus:border-teal-500 focus:outline-none"
                            >
                                <option value="">-- Umum / Tidak terkait layanan --</option>
                                {services.map((service) => (
                                    <option key={service.id} value={service.id}>
                                        {service.name}
                                    </option>
                                ))}
                            </select>
                            {errors.service_id && (
                                <p className="mt-1 text-xs text-red-600">{errors.service_id}</p>
                            )}
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Subjek
                        </label>
                        <input
                            type="text"
                            value={data.subject}
                            onChange={(e) => setData('subject', e.target.value)}
                            placeholder="Subjek keluhan/saran"
                            className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm focus:border-teal-500 focus:outline-none"
                            required
                        />
                        {errors.subject && (
                            <p className="mt-1 text-xs text-red-600">{errors.subject}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Pesan
                        </label>
                        <textarea
                            rows="5"
                            value={data.message}
                            onChange={(e) => setData('message', e.target.value)}
                            placeholder="Tulis pesan..."
                            className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm focus:border-teal-500 focus:outline-none"
                            required
                        />
                        {errors.message && (
                            <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={processing}
                        className="rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-semibold px-6 py-2.5 text-sm transition disabled:opacity-50 cursor-pointer"
                    >
                        {processing ? 'Mengirim...' : 'Kirim'}
                    </button>
                </form>
            </div>
        </PelangganLayout>
    );
}