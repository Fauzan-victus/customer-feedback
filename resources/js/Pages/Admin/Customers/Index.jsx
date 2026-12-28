import { router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import AdminLayout from '../../../layouts/AdminLayout';

export default function Index({ customers = [], services = [] }) {
    const [search, setSearch] = useState('');
    const [showFormModal, setShowFormModal] = useState(false);
    const [editingCustomer, setEditingCustomer] = useState(null);
    const [deletingCustomer, setDeletingCustomer] = useState(null);
    const [showPassword, setShowPassword] = useState(false);

    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
        name: '',
        email: '',
        password: '',
        service_ids: [],
    });

    const filteredCustomers = customers.filter((customer) => {
        const keyword = search.trim().toLowerCase();
        if (!keyword) return true;
        return (
            customer.name.toLowerCase().includes(keyword) ||
            customer.email.toLowerCase().includes(keyword)
        );
    });

    const getInitials = (name = '') =>
        name
            .split(' ')
            .slice(0, 2)
            .map((part) => part[0])
            .join('')
            .toUpperCase();

    const openCreateModal = () => {
        setEditingCustomer(null);
        setShowPassword(false);
        clearErrors();
        setData({
            name: '',
            email: '',
            password: '',
            service_ids: [],
        });
        setShowFormModal(true);
    };

    const openEditModal = (customer) => {
        setEditingCustomer(customer);
        setShowPassword(false);
        clearErrors();
        setData({
            name: customer.name,
            email: customer.email,
            password: '',
            service_ids: customer.service_ids || [],
        });
        setShowFormModal(true);
    };

    const toggleService = (serviceId) => {
        const exists = data.service_ids.includes(serviceId);
        setData(
            'service_ids',
            exists
                ? data.service_ids.filter((id) => id !== serviceId)
                : [...data.service_ids, serviceId]
        );
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();
        if (editingCustomer) {
            put(`/admin/customers/${editingCustomer.id}`, {
                onSuccess: () => {
                    setShowFormModal(false);
                    reset();
                },
            });
        } else {
            post('/admin/customers', {
                onSuccess: () => {
                    setShowFormModal(false);
                    reset();
                },
            });
        }
    };

    const confirmDelete = () => {
        if (!deletingCustomer) return;
        router.delete(`/admin/customers/${deletingCustomer.id}`, {
            onSuccess: () => setDeletingCustomer(null),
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
                        Kelola Pelanggan
                    </h1>
                    <p className="text-sm text-slate-500 mt-1">
                        Buat akun pelanggan dan tentukan layanan yang pernah digunakan agar bisa memberi ulasan.
                    </p>
                </div>

                <button
                    onClick={openCreateModal}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold px-4 py-2.5 text-sm transition shadow-xs self-start sm:self-auto cursor-pointer"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                    <span>Tambah Pelanggan</span>
                </button>
            </div>

            {/* Bar Pencarian */}
            <div className="mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="relative w-full sm:w-80">
                    <svg
                        className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                    </svg>
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Cari nama atau email pelanggan..."
                        className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15 focus:outline-none transition"
                    />
                </div>
                <span className="text-xs font-medium text-slate-500">
                    Menampilkan {filteredCustomers.length} dari {customers.length} pelanggan
                </span>
            </div>

            {/* Tabel Pelanggan */}
            <div className="bg-white border border-slate-200/80 rounded-2xl shadow-[0_1px_3px_rgba(15,23,42,0.03)] overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                        <thead>
                            <tr className="bg-slate-50/80 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-200/80">
                                <th className="py-3.5 px-6 font-semibold w-14">No</th>
                                <th className="py-3.5 px-6 font-semibold">Pelanggan</th>
                                <th className="py-3.5 px-6 font-semibold">Akses Layanan</th>
                                <th className="py-3.5 px-6 font-semibold">Aktivitas</th>
                                <th className="py-3.5 px-6 font-semibold text-right w-40">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {filteredCustomers.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="py-10 px-6 text-center text-slate-400">
                                        {customers.length === 0
                                            ? 'Belum ada akun pelanggan. Klik tombol "Tambah Pelanggan" untuk membuat akun baru.'
                                            : 'Pelanggan tidak ditemukan.'}
                                    </td>
                                </tr>
                            ) : (
                                filteredCustomers.map((customer, index) => (
                                    <tr key={customer.id} className="hover:bg-slate-50/60 transition-colors">
                                        <td className="py-4 px-6 text-slate-500 tabular-nums">
                                            {index + 1}
                                        </td>
                                        <td className="py-4 px-6">
                                            <div className="flex items-center gap-3">
                                                <div className="w-9 h-9 rounded-full bg-teal-50 border border-teal-100 text-teal-800 flex items-center justify-center text-xs font-bold shrink-0">
                                                    {getInitials(customer.name)}
                                                </div>
                                                <div>
                                                    <p className="font-semibold text-slate-900">
                                                        {customer.name}
                                                    </p>
                                                    <p className="text-xs text-slate-500">
                                                        {customer.email}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6 max-w-xs">
                                            {customer.services.length === 0 ? (
                                                <span className="inline-block text-xs text-slate-400 italic">
                                                    Belum ada layanan dipilih
                                                </span>
                                            ) : (
                                                <div className="flex flex-wrap gap-1.5">
                                                    {customer.services.map((service) => (
                                                        <span
                                                            key={service.id}
                                                            className="px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200/70 text-[11px] font-medium"
                                                        >
                                                            {service.name}
                                                        </span>
                                                    ))}
                                                </div>
                                            )}
                                        </td>
                                        <td className="py-4 px-6 whitespace-nowrap">
                                            <div className="text-xs text-slate-600 space-y-0.5">
                                                <p>
                                                    <span className="font-semibold text-amber-600">{customer.reviews_count}</span> Ulasan ·{' '}
                                                    <span className="font-semibold text-teal-700">{customer.complaints_count}</span> Keluhan
                                                </p>
                                                <p className="text-[11px] text-slate-400">
                                                    Gabung {customer.joined_at}
                                                </p>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    onClick={() => openEditModal(customer)}
                                                    className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition cursor-pointer"
                                                >
                                                    Ubah
                                                </button>
                                                <button
                                                    onClick={() => setDeletingCustomer(customer)}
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

            {/* Modal Tambah / Ubah Pelanggan */}
            {showFormModal && (
                <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-2xl border border-slate-200 max-w-lg w-full p-6 shadow-xl max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-3.5 mb-5">
                            <h2 className="text-lg font-bold text-slate-900">
                                {editingCustomer ? 'Ubah Data Pelanggan' : 'Tambah Pelanggan Baru'}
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
                                    Nama Lengkap
                                </label>
                                <input
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    placeholder="Contoh: Budi Santoso"
                                    className="w-full rounded-xl border border-slate-300 bg-slate-50/40 focus:bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15 focus:outline-none transition"
                                    required
                                />
                                {errors.name && (
                                    <p className="mt-1.5 text-xs text-red-600">{errors.name}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    placeholder="nama@email.com"
                                    className="w-full rounded-xl border border-slate-300 bg-slate-50/40 focus:bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15 focus:outline-none transition"
                                    required
                                />
                                {errors.email && (
                                    <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                                    Password{' '}
                                    {editingCustomer && (
                                        <span className="normal-case font-normal text-slate-400">
                                            (Kosongkan jika tidak ingin mengubah)
                                        </span>
                                    )}
                                </label>
                                <div className="relative">
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        value={data.password}
                                        onChange={(e) => setData('password', e.target.value)}
                                        placeholder={editingCustomer ? 'Password baru (opsional)' : 'Minimal 8 karakter'}
                                        className="w-full rounded-xl border border-slate-300 bg-slate-50/40 focus:bg-white pl-3.5 pr-10 py-2.5 text-sm text-slate-800 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15 focus:outline-none transition"
                                        required={!editingCustomer}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute inset-y-0 right-0 px-3 flex items-center text-slate-400 hover:text-slate-600 cursor-pointer"
                                        aria-label="Toggle password"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                    </button>
                                </div>
                                {errors.password && (
                                    <p className="mt-1.5 text-xs text-red-600">{errors.password}</p>
                                )}
                            </div>

                            {/* Centang Layanan yang Pernah Digunakan */}
                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">
                                    Layanan yang Pernah Digunakan
                                </label>
                                {services.length === 0 ? (
                                    <p className="text-xs text-slate-400 bg-slate-50 rounded-xl p-3">
                                        Belum ada data layanan. Tambahkan layanan dulu di menu Kelola Layanan.
                                    </p>
                                ) : (
                                    <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                                        {services.map((service) => {
                                            const checked = data.service_ids.includes(service.id);
                                            return (
                                                <label
                                                    key={service.id}
                                                    className={`flex items-center gap-3 rounded-xl border p-3 text-sm cursor-pointer transition ${
                                                        checked
                                                            ? 'border-teal-600 bg-teal-50/50 text-slate-900'
                                                            : 'border-slate-200 hover:border-slate-300 text-slate-700'
                                                    }`}
                                                >
                                                    <input
                                                        type="checkbox"
                                                        checked={checked}
                                                        onChange={() => toggleService(service.id)}
                                                        className="w-4 h-4 rounded border-slate-300 text-teal-700 focus:ring-teal-600"
                                                    />
                                                    <span className="font-medium leading-snug">
                                                        {service.name}
                                                    </span>
                                                </label>
                                            );
                                        })}
                                    </div>
                                )}
                                {errors.service_ids && (
                                    <p className="mt-1.5 text-xs text-red-600">{errors.service_ids}</p>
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
            {deletingCustomer && (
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
                            Hapus akun pelanggan <span className="font-semibold text-slate-900">&ldquo;{deletingCustomer.name}&rdquo;</span>?
                        </p>
                        <p className="text-xs text-rose-600 bg-rose-50 border border-rose-200/70 rounded-lg px-3 py-2 mt-3 mb-6">
                            Perhatian: Semua ulasan dan riwayat keluhan milik akun ini akan ikut terhapus.
                        </p>

                        <div className="flex justify-center gap-3">
                            <button
                                onClick={() => setDeletingCustomer(null)}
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