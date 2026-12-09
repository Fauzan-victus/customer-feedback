import { router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import AdminLayout from '../../../Layouts/AdminLayout';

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
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-xl font-bold text-gray-800">Kelola Layanan</h1>
                <button
                    onClick={openCreateModal}
                    className="rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-semibold px-4 py-2 text-sm transition cursor-pointer"
                >
                    + Tambah
                </button>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                <table className="w-full text-left border-collapse text-sm">
                    <thead>
                        <tr className="bg-teal-100 text-gray-800 border-b border-teal-200">
                            <th className="py-3 px-4 font-bold w-14">No</th>
                            <th className="py-3 px-4 font-bold">Nama Layanan</th>
                            <th className="py-3 px-4 font-bold">Deskripsi</th>
                            <th className="py-3 px-4 font-bold w-40">Aksi</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {services.length === 0 ? (
                            <tr>
                                <td colSpan="4" className="py-6 px-4 text-center text-gray-500">
                                    Belum ada layanan.
                                </td>
                            </tr>
                        ) : (
                            services.map((service, index) => (
                                <tr key={service.id} className="hover:bg-gray-50">
                                    <td className="py-3 px-4">{index + 1}</td>
                                    <td className="py-3 px-4 font-semibold text-gray-800">
                                        {service.name}
                                    </td>
                                    <td className="py-3 px-4 text-gray-600">
                                        {service.description}
                                    </td>
                                    <td className="py-3 px-4 space-x-3">
                                        <button
                                            onClick={() => openEditModal(service)}
                                            className="text-teal-700 hover:underline font-medium cursor-pointer"
                                        >
                                            [Ubah]
                                        </button>
                                        <button
                                            onClick={() => setDeletingService(service)}
                                            className="text-red-600 hover:underline font-medium cursor-pointer"
                                        >
                                            [Hapus]
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Modal Tambah / Ubah Layanan */}
            {showFormModal && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-lg">
                        <h2 className="text-lg font-bold text-gray-800 mb-4">
                            {editingService ? 'Ubah Layanan' : 'Tambah Layanan Baru'}
                        </h2>
                        <form onSubmit={handleFormSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Nama Layanan
                                </label>
                                <input
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm focus:border-teal-500 focus:outline-none"
                                    required
                                />
                                {errors.name && (
                                    <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                                )}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Deskripsi
                                </label>
                                <textarea
                                    rows="4"
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                    className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm focus:border-teal-500 focus:outline-none"
                                    required
                                />
                                {errors.description && (
                                    <p className="mt-1 text-xs text-red-600">{errors.description}</p>
                                )}
                            </div>
                            <div className="flex justify-end gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setShowFormModal(false)}
                                    className="px-4 py-2 rounded-lg border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50 cursor-pointer"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold disabled:opacity-50 cursor-pointer"
                                >
                                    {processing ? 'Menyimpan...' : 'Simpan'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Modal Konfirmasi Hapus (Gambar 2.21) */}
            {deletingService && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
                    <div className="bg-white border-2 border-dashed border-gray-300 rounded-xl max-w-sm w-full p-6 text-center shadow-lg">
                        <h2 className="text-lg font-bold text-gray-800 mb-2">
                            Konfirmasi Hapus
                        </h2>
                        <p className="text-sm text-gray-600 mb-1">
                            Hapus layanan <span className="font-semibold">"{deletingService.name}"</span>?
                        </p>
                        <p className="text-xs text-red-600 mb-6">
                            Rating dan ulasan layanan ikut terhapus.
                        </p>
                        <div className="flex justify-center gap-3">
                            <button
                                onClick={() => setDeletingService(null)}
                                className="px-5 py-2 rounded-lg border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50 cursor-pointer"
                            >
                                Batal
                            </button>
                            <button
                                onClick={confirmDelete}
                                className="px-5 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold cursor-pointer"
                            >
                                Hapus
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}