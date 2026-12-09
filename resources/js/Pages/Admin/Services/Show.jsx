import { Link } from '@inertiajs/react';
import {
    Bar,
    BarChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts';
import AdminLayout from '../../../Layouts/AdminLayout';

export default function Show({ service, chartData, reviews }) {
    return (
        <AdminLayout>
            <div className="mb-4">
                <Link
                    href="/admin/dashboard"
                    className="text-sm text-teal-700 hover:underline font-medium"
                >
                    ← Kembali ke Dashboard
                </Link>
            </div>

            <h1 className="text-xl font-bold text-gray-800 mb-6">
                Detail Rating: {service.name}
            </h1>

            {/* Ringkasan & Grafik Distribusi */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm flex flex-col justify-center space-y-3">
                    <p className="text-lg font-bold text-gray-800">
                        Rata-rata: {service.review_count > 0 ? `${service.average_rating} / 5` : '-'}
                    </p>
                    <p className="text-sm text-gray-700">
                        Jumlah ulasan: <span className="font-semibold">{service.review_count}</span>
                    </p>
                    <p className="text-sm text-gray-700">
                        Skor kepuasan:{' '}
                        <span className="font-semibold text-teal-700">
                            {service.review_count > 0 ? `${service.satisfaction_score}%` : '0%'}
                        </span>
                    </p>
                </div>

                <div className="md:col-span-2 bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                    <h2 className="font-bold text-gray-800 text-sm mb-3">
                        Distribusi bintang
                    </h2>
                    <div className="h-52 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartData} layout="vertical">
                                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                                <XAxis type="number" allowDecimals={false} />
                                <YAxis dataKey="bintang" type="category" width={40} />
                                <Tooltip />
                                <Bar dataKey="jumlah" name="Jumlah" fill="#0d9488" radius={[0, 6, 6, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Tabel Daftar Ulasan */}
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                <table className="w-full text-left border-collapse text-sm">
                    <thead>
                        <tr className="bg-teal-100 text-gray-800 border-b border-teal-200">
                            <th className="py-3 px-4 font-bold">Pelanggan</th>
                            <th className="py-3 px-4 font-bold">Rating</th>
                            <th className="py-3 px-4 font-bold">Ulasan</th>
                            <th className="py-3 px-4 font-bold">Tanggal</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {reviews.length === 0 ? (
                            <tr>
                                <td colSpan="4" className="py-6 px-4 text-center text-gray-500">
                                    Belum ada ulasan untuk layanan ini.
                                </td>
                            </tr>
                        ) : (
                            reviews.map((review) => (
                                <tr key={review.id} className="hover:bg-gray-50">
                                    <td className="py-3 px-4 font-medium text-gray-800">
                                        {review.user_name}
                                    </td>
                                    <td className="py-3 px-4 text-amber-500 font-semibold">
                                        {review.rating} ★
                                    </td>
                                    <td className="py-3 px-4 text-gray-600">{review.comment}</td>
                                    <td className="py-3 px-4 text-gray-500">{review.created_at}</td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </AdminLayout>
    );
}