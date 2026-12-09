import { Link, router, usePage } from '@inertiajs/react';

export default function AdminLayout({ children }) {
    const { auth, flash } = usePage().props;

    const handleLogout = (e) => {
        e.preventDefault();
        router.post('/logout');
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <nav className="bg-teal-100 border-b border-teal-200 px-6 py-4">
                <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
                    <Link href="/admin/dashboard" className="font-bold text-gray-800 text-lg">
                        Admin · Customer Feedback &amp; Rating
                    </Link>
                    <div className="flex items-center gap-6 text-sm font-medium text-gray-700">
                        <Link href="/admin/dashboard" className="hover:text-teal-700">
                            Dashboard
                        </Link>
                        <Link href="/admin/services" className="hover:text-teal-700">
                            Kelola Layanan
                        </Link>
                        <Link href="/admin/complaints" className="hover:text-teal-700">
                            Keluhan
                        </Link>
                        <span className="text-gray-400">|</span>
                        <span className="text-gray-600">{auth?.user?.name}</span>
                        <button
                            onClick={handleLogout}
                            className="text-red-600 hover:text-red-800 font-semibold cursor-pointer"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </nav>

            <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-8">
                {flash?.success && (
                    <div className="mb-6 rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-800">
                        {flash.success}
                    </div>
                )}
                {flash?.error && (
                    <div className="mb-6 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-800">
                        {flash.error}
                    </div>
                )}
                {children}
            </main>
        </div>
    );
}