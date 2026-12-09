import { Link, useForm } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';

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

    return (
        <AdminLayout>
            <div className="mb-4">
                <Link
                    href="/admin/complaints"
                    className="text-sm text-teal-700 hover:underline font-medium"
                >
                    ← Kembali ke Daftar Keluhan
                </Link>
            </div>

            <h1 className="text-xl font-bold text-gray-800 mb-6">Balas Keluhan</h1>

            <div className="max-w-3xl space-y-6">
                {/* Kotak Detail Keluhan */}
                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm space-y-2">
                    <p className="text-sm font-bold text-gray-800 capitalize">
                        {complaint.user_name} · {complaint.type}
                        {complaint.service_name ? ` · ${complaint.service_name}` : ''}
                    </p>
                    <p className="text-xs text-gray-400">{complaint.created_at}</p>
                    <p className="text-sm font-semibold text-gray-800 pt-2">
                        Subjek: {complaint.subject}
                    </p>
                    <p className="text-sm text-gray-700">
                        Pesan: {complaint.message}
                    </p>
                </div>

                {/* Riwayat Balasan Sebelumnya (jika sudah pernah dibalas) */}
                {complaint.replies.length > 0 && (
                    <div className="space-y-3">
                        <h2 className="text-sm font-bold text-gray-700">
                            Riwayat Balasan Admin:
                        </h2>
                        {complaint.replies.map((item) => (
                            <div
                                key={item.id}
                                className="rounded-xl bg-teal-50 border border-teal-200 p-4 text-sm"
                            >
                                <p className="text-xs font-semibold text-teal-800 mb-1">
                                    {item.admin_name} · {item.created_at}
                                </p>
                                <p className="text-gray-700">{item.reply}</p>
                            </div>
                        ))}
                    </div>
                )}

                {/* Form Balasan Admin */}
                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-bold text-gray-800 mb-2">
                                Balasan Admin
                            </label>
                            <textarea
                                rows="5"
                                value={data.reply}
                                onChange={(e) => setData('reply', e.target.value)}
                                placeholder="Tulis balasan..."
                                className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm focus:border-teal-500 focus:outline-none"
                                required
                            />
                            {errors.reply && (
                                <p className="mt-1 text-xs text-red-600">{errors.reply}</p>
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
            </div>
        </AdminLayout>
    );
}