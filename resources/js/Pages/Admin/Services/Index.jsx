import { router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import AdminLayout from '../../../layouts/AdminLayout';

export default function Index({ services }) {
    const [showFormModal, setShowFormModal] = useState(false);
    const [editingService, setEditingService] = useState(null);
    const [deletingService, setDeletingService] = useState(null);

    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
        name: '',
        description: '',
    });

    const openCreateModal = () => {
        setEditingService(null);
        reset();
        clearErrors();
        setShowFormModal(true);
    };

    const openEditModal = (service) => {
        setEditingService(service);
        clearErrors();
        setData({
            name: service.name,
            description: service.description,
        });
        setShowFormModal(true);
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();
        if (editingService) {
            put(`/admin/services/${editingService.id}`, {
                onSuccess: () => {
                    setShowFormModal(false);
                    reset();
                },
            });
        } else {
            post('/admin/services', {
                onSuccess: () => {
                    setShowFormModal(false);
                    reset();
                },
            });
        }
    };

    const confirmDelete = () => {
        if (!deletingService) return;
        router.delete(`/admin/services/${deletingService.id}`, {
            onSuccess: () => setDeletingService(null),
        });
    };

    return (
        <AdminLayout>
            <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-teal-700 mb-1">
                        Data Master
                    </p>
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                        Kelola Layanan
                    </h1>
                    <p className="text-sm text-slate-500 mt-1">
                        Tambah, perbarui, atau hapus daftar layanan CV Seven Smarts Indonesia.
                    </p>
                </div>

                <button
                    onClick={openCreateModal}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold px-4 py-2.5 text-sm transition shadow-xs self-start sm:self-auto cursor-pointer"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                    <span>Tambah Layanan</span>
                </button>
            </div>

            <div className="bg-white border border-slate-200/80 rounded-2xl shadow-[0_1px_3px_rgba(15,23,42,0.03)] overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                        <thead>
                            <tr className="bg-slate-50/80 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-200/80">
                                <th className="py-3.5 px-6 font-semibold w-16">No</th>
                                <th className="py-3.5 px-6 font-semibold">Nama Layanan</th>
                                <th className="py-3.5 px-6 font-semibold">Deskripsi</th>
                                <th className="py-3.5 px-6 font-semibold text-right w-44">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {services.length === 0 ? (
                                <tr>
                                    <td colSpan="4" className="py-10 px-6 text-center text-slate-400">
                                        Belum ada data layanan. Klik tombol &ldquo;Tambah Layanan&rdquo; untuk memulai.
                                    </td>
                                </tr>
                            ) : (
                                services.map((service, index) => (
                                    <tr key={service.id} className="hover:bg-slate-50/60 transition-colors">
                                        <td className="py-4 px-6 text-slate-500 tabular-nums">
                                            {index + 1}
                                        </td>
                                        <td className="py-4 px-6 font-semibold text-slate-900">
                                            {service.name}
                                        </td>
                                        <td className="py-4 px-6 text-slate-600 leading-relaxed max-w-lg">
                                            {service.description}
                                        </td>
                                        <td className="py-4 px-6">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    onClick={() => openEditModal(service)}
                                                    className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition cursor-pointer"
                                                >
                                                    Ubah
                                                </button>
                                                <button
                                                    onClick={() => setDeletingService(service)}
                                                    className="px-3 py-1.5 rounded-lg border border-rose-200 bg-rose-50/60 hover:bg-rose-100/80 text-rose-700 text-xs font-semibold transition cursor-pointer"
                                                >
                                                    Hapus
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal Tambah / Ubah Layanan */}
            {showFormModal && (
                <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full p-6 shadow-xl">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-3.5 mb-5">
                            <h2 className="text-lg font-bold text-slate-900">
                                {editingService ? 'Ubah Layanan' : 'Tambah Layanan Baru'}
                            </h2>
                            <button
                                onClick={() => setShowFormModal(false)}
                                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <form onSubmit={handleFormSubmit} className="space-y-4">
                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                                    Nama Layanan
                                </label>
                                <input
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    placeholder="Contoh: Pembuatan Website Perusahaan"
                                    className="w-full rounded-xl border border-slate-300 bg-slate-50/40 focus:bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15 focus:outline-none transition"
                                    required
                                />
                                {errors.name && (
                                    <p className="mt-1.5 text-xs text-red-600">{errors.name}</p>
                                )}
                            </div>
                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                                    Deskripsi Layanan
                                </label>
                                <textarea
                                    rows="4"
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                    placeholder="Jelaskan cakupan dan manfaat layanan ini..."
                                    className="w-full rounded-xl border border-slate-300 bg-slate-50/40 focus:bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15 focus:outline-none transition"
                                    required
                                />
                                {errors.description && (
                                    <p className="mt-1.5 text-xs text-red-600">{errors.description}</p>
                                )}
                            </div>
                            <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-100">
                                <button
                                    type="button"
                                    onClick={() => setShowFormModal(false)}
                                    className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="px-5 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold disabled:opacity-50 transition cursor-pointer"
                                >
                                    {processing ? 'Menyimpan...' : 'Simpan'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Modal Konfirmasi Hapus */}
            {deletingService && (
                <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-2xl border border-slate-200 max-w-sm w-full p-6 text-center shadow-xl">
                        <div className="w-12 h-12 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mx-auto mb-4">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                            </svg>
                        </div>

                        <h2 className="text-lg font-bold text-slate-900 mb-1.5">
                            Konfirmasi Hapus
                        </h2>
                        <p className="text-sm text-slate-600 mb-1">
                            Hapus layanan <span className="font-semibold text-slate-900">&ldquo;{deletingService.name}&rdquo;</span>?
                        </p>
                        <p className="text-xs text-rose-600 bg-rose-50 border border-rose-200/70 rounded-lg px-3 py-2 mt-3 mb-6">
                            Perhatian: Semua rating dan ulasan pada layanan ini akan ikut terhapus.
                        </p>

                        <div className="flex justify-center gap-3">
                            <button
                                onClick={() => setDeletingService(null)}
                                className="flex-1 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                            >
                                Batal
                            </button>
                            <button
                                onClick={confirmDelete}
                                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold transition cursor-pointer"
                            >
                                Ya, Hapus
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}