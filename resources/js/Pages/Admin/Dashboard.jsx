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
import AdminLayout from '../../Layouts/AdminLayout';

export default function Dashboard({ services, chartData }) {
    return (
        <AdminLayout>
            <h1 className="text-xl font-bold text-gray-800 mb-6">
                Dashboard Rating per Layanan
            </h1>

            {/* Kartu Ringkasan per Layanan */}
            {services.length === 0 ? (
                <div className="bg-white border border-gray-200 rounded-xl p-6 text-sm text-gray-500 mb-8">
                    Belum ada data layanan. Silakan tambahkan layanan terlebih dahulu.
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {services.map((service) => (
                        <Link
                            key={service.id}
                            href={`/admin/dashboard/${service.id}`}
                            className="block bg-white border border-gray-200 hover:border-teal-400 rounded-xl p-6 shadow-sm transition"
                        >
                            <h2 className="font-bold text-gray-800 text-base mb-3">
                                {service.name}
                            </h2>
                            <p className="text-sm text-gray-700 mb-2">
                                Rata-rata:{' '}
                                <span className="font-bold text-gray-900">
                                    {service.review_count > 0 ? service.average_rating : '-'}
                                </span>
                            </p>
                            <p className="text-xs text-gray-600">
                                Ulasan: <span className="font-semibold">{service.review_count}</span>{' '}
                                · Skor:{' '}
                                <span className="font-semibold text-teal-700">
                                    {service.review_count > 0 ? `${service.satisfaction_score}%` : '0%'}
                                </span>
                            </p>
                        </Link>
                    ))}
                </div>
            )}

            {/* Bagian Bawah: Grafik Recharts & Menu Cepat */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                    <h2 className="font-bold text-gray-800 text-base mb-4">
                        Distribusi Bintang (Recharts)
                    </h2>
                    <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="bintang" />
                                <YAxis allowDecimals={false} />
                                <Tooltip />
                                <Bar dataKey="jumlah" name="Jumlah Ulasan" fill="#0d9488" radius={[6, 6, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm flex flex-col justify-between">
                    <div>
                        <h2 className="font-bold text-gray-800 text-base mb-4">
                            Menu cepat
                        </h2>
                        <ul className="space-y-3 text-sm text-gray-700">
                            {services.length > 0 && (
                                <li>
                                    <Link
                                        href={`/admin/dashboard/${services[0].id}`}
                                        className="hover:text-teal-700 font-medium flex items-center gap-2"
                                    >
                                        <span>›</span> Detail rating layanan
                                    </Link>
                                </li>
                            )}
                            <li>
                                <Link
                                    href="/admin/services"
                                    className="hover:text-teal-700 font-medium flex items-center gap-2"
                                >
                                    <span>›</span> Kelola layanan
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/admin/complaints"
                                    className="hover:text-teal-700 font-medium flex items-center gap-2"
                                >
                                    <span>›</span> Daftar keluhan
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <p className="text-xs text-gray-400 mt-6">
                        Klik salah satu kartu layanan di atas untuk melihat detail ulasannya.
                    </p>
                </div>
            </div>
        </AdminLayout>
    );
}