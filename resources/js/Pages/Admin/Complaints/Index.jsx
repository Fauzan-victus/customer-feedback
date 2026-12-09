import { Link, router } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';

export default function Index({ complaints, currentStatus }) {
    const handleFilterChange = (e) => {
        const status = e.target.value;
        router.get(
            '/admin/complaints',
            status === 'semua' ? {} : { status },
            { preserveState: true }
        );
    };

    return (
        <AdminLayout>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <h1 className="text-xl font-bold text-gray-800">
                    Daftar Keluhan dan Saran
                </h1>

                <div className="flex items-center gap-2">
                    <label className="text-sm text-gray-600">Filter status:</label>
                    <select
                        value={currentStatus}
                        onChange={handleFilterChange}
                        className="rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm focus:border-teal-500 focus:outline-none"
                    >
                        <option value="semua">Semua</option>
                        <option value="menunggu">Menunggu</option>
                        <option value="dibalas">Dibalas</option>
                    </select>
                </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                <table className="w-full text-left border-collapse text-sm">
                    <thead>
                        <tr className="bg-teal-100 text-gray-800 border-b border-teal-200">
                            <th className="py-3 px-4 font-bold">Pelanggan</th>
                            <th className="py-3 px-4 font-bold">Jenis</th>
                            <th className="py-3 px-4 font-bold">Subjek</th>
                            <th className="py-3 px-4 font-bold">Status</th>
                            <th className="py-3 px-4 font-bold w-28">Aksi</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {complaints.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="py-6 px-4 text-center text-gray-500">
                                    Tidak ada data keluhan atau saran.
                                </td>
                            </tr>
                        ) : (
                            complaints.map((item) => (
                                <tr key={item.id} className="hover:bg-gray-50">
                                    <td className="py-3 px-4 font-medium text-gray-800">
                                        {item.user_name}
                                    </td>
                                    <td className="py-3 px-4 capitalize text-gray-700">
                                        {item.type}
                                    </td>
                                    <td className="py-3 px-4 text-gray-700">
                                        {item.subject}
                                        {item.service_name && (
                                            <span className="block text-xs text-gray-400">
                                                Layanan: {item.service_name}
                                            </span>
                                        )}
                                    </td>
                                    <td className="py-3 px-4">
                                        <span
                                            className={`px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${
                                                item.status === 'dibalas'
                                                    ? 'bg-teal-100 text-teal-800'
                                                    : 'bg-amber-100 text-amber-800'
                                            }`}
                                        >
                                            {item.status}
                                        </span>
                                    </td>
                                    <td className="py-3 px-4">
                                        <Link
                                            href={`/admin/complaints/${item.id}/reply`}
                                            className="text-teal-700 hover:underline font-semibold"
                                        >
                                            {item.status === 'menunggu' ? '[Balas]' : '[Lihat]'}
                                        </Link>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </AdminLayout>
    );
}