import { Link, router } from '@inertiajs/react';
import AdminLayout from '../../../layouts/AdminLayout';

export default function Index({ complaints, currentStatus }) {
    const handleFilterChange = (status) => {
        router.get(
            '/admin/complaints',
            status === 'semua' ? {} : { status },
            { preserveState: true }
        );
    };

    const filterTabs = [
        { label: 'Semua', value: 'semua' },
        { label: 'Menunggu', value: 'menunggu' },
        { label: 'Dibalas', value: 'dibalas' },
    ];

    return (
        <AdminLayout>
            <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-teal-700 mb-1">
                        Tiket Masuk
                    </p>
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                        Daftar Keluhan dan Saran
                    </h1>
                    <p className="text-sm text-slate-500 mt-1">
                        Tinjau laporan maupun saran dari pelanggan dan kirimkan tanggapan resmi.
                    </p>
                </div>

                {/* Segmented Filter Tabs */}
                <div className="inline-flex rounded-xl bg-white border border-slate-200/80 p-1 shadow-2xs self-start sm:self-auto">
                    {filterTabs.map((tab) => (
                        <button
                            key={tab.value}
                            type="button"
                            onClick={() => handleFilterChange(tab.value)}
                            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                                currentStatus === tab.value
                                    ? 'bg-teal-700 text-white shadow-2xs'
                                    : 'text-slate-600 hover:text-slate-900'
                            }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="bg-white border border-slate-200/80 rounded-2xl shadow-[0_1px_3px_rgba(15,23,42,0.03)] overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                        <thead>
                            <tr className="bg-slate-50/80 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-200/80">
                                <th className="py-3.5 px-6 font-semibold">Pelanggan</th>
                                <th className="py-3.5 px-6 font-semibold">Jenis</th>
                                <th className="py-3.5 px-6 font-semibold">Subjek</th>
                                <th className="py-3.5 px-6 font-semibold">Status</th>
                                <th className="py-3.5 px-6 font-semibold text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {complaints.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="py-10 px-6 text-center text-slate-400">
                                        Tidak ada data keluhan atau saran untuk filter ini.
                                    </td>
                                </tr>
                            ) : (
                                complaints.map((item) => (
                                    <tr key={item.id} className="hover:bg-slate-50/60 transition-colors">
                                        <td className="py-4 px-6">
                                            <p className="font-semibold text-slate-900">{item.user_name}</p>
                                            <p className="text-xs text-slate-400">{item.created_at}</p>
                                        </td>
                                        <td className="py-4 px-6">
                                            <span
                                                className={`px-2.5 py-0.5 rounded-md text-[11px] font-semibold uppercase tracking-wide ${
                                                    item.type === 'keluhan'
                                                        ? 'bg-rose-50 text-rose-700 border border-rose-200/70'
                                                        : 'bg-sky-50 text-sky-700 border border-sky-200/70'
                                                }`}
                                            >
                                                {item.type}
                                            </span>
                                        </td>
                                        <td className="py-4 px-6">
                                            <p className="font-medium text-slate-800">{item.subject}</p>
                                            {item.service_name && (
                                                <span className="inline-block text-[11px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded mt-1">
                                                    {item.service_name}
                                                </span>
                                            )}
                                        </td>
                                        <td className="py-4 px-6">
                                            <span
                                                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${
                                                    item.status === 'dibalas'
                                                        ? 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20'
                                                        : 'bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-600/20'
                                                }`}
                                            >
                                                <span
                                                    className={`w-1.5 h-1.5 rounded-full ${
                                                        item.status === 'dibalas'
                                                            ? 'bg-emerald-500'
                                                            : 'bg-amber-500'
                                                    }`}
                                                />
                                                {item.status}
                                            </span>
                                        </td>
                                        <td className="py-4 px-6 text-right">
                                            <Link
                                                href={`/admin/complaints/${item.id}/reply`}
                                                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                                                    item.status === 'menunggu'
                                                        ? 'bg-teal-700 hover:bg-teal-800 text-white shadow-2xs'
                                                        : 'border border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                                                }`}
                                            >
                                                {item.status === 'menunggu' ? 'Balas' : 'Lihat Detail'}
                                            </Link>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </AdminLayout>
    );
}