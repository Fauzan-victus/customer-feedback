import { Link, useForm } from '@inertiajs/react';

export default function Register() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/register');
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <header className="bg-teal-100 border-b border-teal-200 px-6 py-4">
                <div className="max-w-6xl mx-auto flex items-center justify-between">
                    <span className="font-bold text-gray-800 text-lg">
                        Customer Feedback &amp; Rating
                    </span>
                    <div className="flex gap-5 text-sm font-medium text-gray-700">
                        <Link href="/login" className="hover:text-teal-700">
                            Login
                        </Link>
                        <Link href="/register" className="text-teal-800 font-semibold">
                            Register
                        </Link>
                    </div>
                </div>
            </header>

            <div className="flex-1 flex items-center justify-center px-4 py-12">
                <div className="w-full max-w-md bg-white border border-gray-200 rounded-xl shadow-sm p-8">
                    <h1 className="text-xl font-bold text-center text-gray-800 mb-6">
                        Daftar Akun Baru
                    </h1>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Nama
                            </label>
                            <input
                                type="text"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                placeholder="Nama lengkap"
                                className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm focus:border-teal-500 focus:outline-none"
                                required
                            />
                            {errors.name && (
                                <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Email
                            </label>
                            <input
                                type="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                placeholder="nama@email.com"
                                className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm focus:border-teal-500 focus:outline-none"
                                required
                            />
                            {errors.email && (
                                <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Password
                            </label>
                            <input
                                type="password"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                placeholder="Minimal 8 karakter"
                                className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm focus:border-teal-500 focus:outline-none"
                                required
                            />
                            {errors.password && (
                                <p className="mt-1 text-xs text-red-600">{errors.password}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Konfirmasi Password
                            </label>
                            <input
                                type="password"
                                value={data.password_confirmation}
                                onChange={(e) => setData('password_confirmation', e.target.value)}
                                placeholder="Ulangi password"
                                className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm focus:border-teal-500 focus:outline-none"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-semibold py-2.5 text-sm transition disabled:opacity-50 cursor-pointer"
                        >
                            {processing ? 'Mendaftarkan...' : 'Daftar'}
                        </button>
                    </form>

                    <p className="mt-5 text-center text-sm text-gray-600">
                        Sudah punya akun?{' '}
                        <Link href="/login" className="text-teal-700 font-semibold hover:underline">
                            Masuk
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}