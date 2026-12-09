import PelangganLayout from '../../../Layouts/PelangganLayout';

export default function History({ complaints }) {
    return (
        <PelangganLayout>
            <h1 className="text-xl font-bold text-gray-800 mb-6">
                Riwayat Keluhan dan Balasan
            </h1>

            {complaints.length === 0 ? (
                <div className="bg-white border border-gray-200 rounded-xl p-8 text-center text-gray-500">
                    Anda belum pernah mengirim keluhan atau saran.
                </div>
            ) : (
                <div className="space-y-4">
                    {complaints.map((item) => (
                        <div
                            key={item.id}
                            className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm"
                        >
                            <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                                <div>
                                    <h2 className="font-bold text-gray-800">
                                        <span className="capitalize">[{item.type}]</span>{' '}
                                        {item.subject}
                                    </h2>
                                    <p className="text-xs text-gray-400 mt-0.5">
                                        {item.created_at}
                                        {item.service_name && ` · Layanan: ${item.service_name}`}
                                    </p>
                                </div>

                                <span
                                    className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${
                                        item.status === 'dibalas'
                                            ? 'bg-teal-100 text-teal-800'
                                            : 'bg-amber-100 text-amber-800'
                                    }`}
                                >
                                    {item.status}
                                </span>
                            </div>

                            <p className="text-sm text-gray-700 mb-4">{item.message}</p>

                            {item.replies.length === 0 ? (
                                <p className="text-xs text-gray-400 italic">
                                    Belum ada balasan
                                </p>
                            ) : (
                                <div className="space-y-2 border-t border-gray-100 pt-3">
                                    {item.replies.map((reply) => (
                                        <div
                                            key={reply.id}
                                            className="rounded-lg bg-teal-50 border border-teal-100 p-3 text-sm"
                                        >
                                            <p className="font-semibold text-teal-800 text-xs mb-1">
                                                Balasan admin ({reply.admin_name}) · {reply.created_at}:
                                            </p>
                                            <p className="text-gray-700">{reply.reply}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </PelangganLayout>
    );
}