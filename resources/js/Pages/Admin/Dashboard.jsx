import { Link } from '@inertiajs/react';
import { useRef, useState } from 'react';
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

export default function Dashboard({ services, chartData, customers }) {
    const [selectedCustomer, setSelectedCustomer] = useState(null);
    const sliderRef = useRef(null);

    const scrollCards = (direction) => {
        if (!sliderRef.current) return;
        const scrollAmount = sliderRef.current.clientWidth / 3 + 8;
        sliderRef.current.scrollBy({
            left: direction === 'left' ? -scrollAmount : scrollAmount,
            behavior: 'smooth',
        });
    };

    return (
        <AdminLayout>
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-xl font-bold text-gray-800">
                    Dashboard Rating per Layanan
                </h1>

                {services.length > 3 && (
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() => scrollCards('left')}
                            className="w-8 h-8 rounded-lg border border-gray-300 bg-white hover:bg-teal-50 hover:border-teal-400 text-gray-700 font-bold flex items-center justify-center transition cursor-pointer"
                            title="Geser ke kiri"
                        >
                            ‹
                        </button>
                        <button
                            type="button"
                            onClick={() => scrollCards('right')}
                            className="w-8 h-8 rounded-lg border border-gray-300 bg-white hover:bg-teal-50 hover:border-teal-400 text-gray-700 font-bold flex items-center justify-center transition cursor-pointer"
                            title="Geser ke kanan"
                        >
                            ›
                        </button>
                    </div>
                )}
            </div>

            {/* Kartu Ringkasan per Layanan (Scroll Horizontal Kanan-Kiri) */}
            {services.length === 0 ? (
                <div className="bg-white border border-gray-200 rounded-xl p-6 text-sm text-gray-500 mb-8">
                    Belum ada data layanan. Silakan tambahkan layanan terlebih dahulu.
                </div>
            ) : (
                <div
                    ref={sliderRef}
                    className="flex gap-6 overflow-x-auto pb-3 mb-6 snap-x snap-mandatory scroll-smooth"
                >
                    {services.map((service) => (
                        <Link
                            key={service.id}
                            href={`/admin/dashboard/${service.id}`}
                            className="shrink-0 w-full md:w-[calc((100%-3rem)/3)] snap-start block bg-white border border-gray-200 hover:border-teal-400 rounded-xl p-6 shadow-sm transition"
                        >
                            <h2 className="font-bold text-gray-800 text-base mb-3 truncate">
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

            {/* Bagian Bawah: Grafik Recharts & Daftar Pelanggan */}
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

                {/* Daftar Pelanggan */}
                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="font-bold text-gray-800 text-base">
                            Daftar Pelanggan
                        </h2>
                        <span className="text-xs font-semibold bg-teal-100 text-teal-800 px-2.5 py-0.5 rounded-full">
                            {customers.length} Akun
                        </span>
                    </div>

                    {customers.length === 0 ? (
                        <p className="text-sm text-gray-500">
                            Belum ada pelanggan terdaftar.
                        </p>
                    ) : (
                        <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                            {customers.map((customer) => (
                                <button
                                    key={customer.id}
                                    type="button"
                                    onClick={() => setSelectedCustomer(customer)}
                                    className="w-full text-left rounded-lg border border-gray-200 hover:border-teal-400 hover:bg-teal-50/40 p-3 transition cursor-pointer"
                                >
                                    <div className="flex items-center justify-between gap-2">
                                        <p className="font-semibold text-sm text-gray-800 truncate">
                                            {customer.name}
                                        </p>
                                        <span className="text-xs text-teal-700 font-medium shrink-0">
                                            Detail ›
                                        </span>
                                    </div>
                                    <p className="text-xs text-gray-500 truncate mt-0.5">
                                        {customer.email}
                                    </p>
                                    <div className="flex items-center gap-3 mt-2 text-[11px] text-gray-600">
                                        <span>Gabung: {customer.joined_at}</span>
                                        <span>·</span>
                                        <span className="font-medium text-amber-600">
                                            {customer.reviews_count} Ulasan
                                        </span>
                                        <span>·</span>
                                        <span className="font-medium text-teal-700">
                                            {customer.complaints_count} Keluhan
                                        </span>
                                    </div>
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Modal Detail Pelanggan */}
            {selectedCustomer && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-xl max-w-lg w-full p-6 shadow-lg max-h-[85vh] overflow-y-auto">
                        <div className="flex items-start justify-between border-b border-gray-200 pb-4 mb-4">
                            <div>
                                <h2 className="text-lg font-bold text-gray-800">
                                    {selectedCustomer.name}
                                </h2>
                                <p className="text-sm text-gray-500">
                                    {selectedCustomer.email} · Bergabung {selectedCustomer.joined_at}
                                </p>
                            </div>
                            <button
                                onClick={() => setSelectedCustomer(null)}
                                className="text-gray-400 hover:text-gray-700 font-bold text-lg cursor-pointer"
                            >
                                ✕
                            </button>
                        </div>

                        {/* Ringkasan Statistik Pelanggan */}
                        <div className="grid grid-cols-2 gap-3 mb-5">
                            <div className="rounded-lg bg-amber-50 border border-amber-200 p-3">
                                <p className="text-xs text-amber-800">Total Ulasan</p>
                                <p className="text-lg font-bold text-amber-900">
                                    {selectedCustomer.reviews_count}
                                </p>
                            </div>
                            <div className="rounded-lg bg-teal-50 border border-teal-200 p-3">
                                <p className="text-xs text-teal-800">Total Keluhan/Saran</p>
                                <p className="text-lg font-bold text-teal-900">
                                    {selectedCustomer.complaints_count}
                                </p>
                            </div>
                        </div>

                        {/* Daftar Ulasan Pelanggan */}
                        <div className="mb-5">
                            <h3 className="text-sm font-bold text-gray-800 mb-2">
                                Riwayat Rating &amp; Ulasan
                            </h3>
                            {selectedCustomer.reviews.length === 0 ? (
                                <p className="text-xs text-gray-500 italic">
                                    Belum pernah memberi rating layanan.
                                </p>
                            ) : (
                                <div className="space-y-2">
                                    {selectedCustomer.reviews.map((rev) => (
                                        <div
                                            key={rev.id}
                                            className="rounded-lg border border-gray-200 p-3 text-xs"
                                        >
                                            <div className="flex justify-between font-semibold text-gray-800 mb-1">
                                                <span>{rev.service_name}</span>
                                                <span className="text-amber-500">
                                                    {rev.rating} ★
                                                </span>
                                            </div>
                                            <p className="text-gray-600">{rev.comment}</p>
                                            <p className="text-[11px] text-gray-400 mt-1">
                                                {rev.created_at}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Daftar Keluhan Pelanggan */}
                        <div>
                            <h3 className="text-sm font-bold text-gray-800 mb-2">
                                Riwayat Keluhan &amp; Saran
                            </h3>
                            {selectedCustomer.complaints.length === 0 ? (
                                <p className="text-xs text-gray-500 italic">
                                    Belum pernah mengirim keluhan atau saran.
                                </p>
                            ) : (
                                <div className="space-y-2">
                                    {selectedCustomer.complaints.map((comp) => (
                                        <div
                                            key={comp.id}
                                            className="rounded-lg border border-gray-200 p-3 text-xs"
                                        >
                                            <div className="flex justify-between items-center mb-1">
                                                <span className="font-semibold text-gray-800 capitalize">
                                                    [{comp.type}] {comp.subject}
                                                </span>
                                                <span
                                                    className={`px-2 py-0.5 rounded-full text-[10px] font-semibold capitalize ${
                                                        comp.status === 'dibalas'
                                                            ? 'bg-teal-100 text-teal-800'
                                                            : 'bg-amber-100 text-amber-800'
                                                    }`}
                                                >
                                                    {comp.status}
                                                </span>
                                            </div>
                                            <p className="text-[11px] text-gray-400">
                                                {comp.created_at}
                                                {comp.service_name && ` · ${comp.service_name}`}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="mt-6 text-right">
                            <button
                                onClick={() => setSelectedCustomer(null)}
                                className="px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold cursor-pointer"
                            >
                                Tutup
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}