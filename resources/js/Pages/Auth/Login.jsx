import { Link, useForm, usePage } from '@inertiajs/react';

export default function Login() {
    const { flash } = usePage().props;
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/login');
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <header className="bg-teal-100 border-b border-teal-200 px-6 py-4">
                <div className="max-w-6xl mx-auto flex items-center justify-between">
                    <span className="font-bold text-gray-800 text-lg">
                        Customer Feedback &amp; Rating
                    </span>
                    <div className="flex gap-5 text-sm font-medium text-gray-700">
                        <Link href="/login" className="text-teal-800 font-semibold">
                            Login
                        </Link>
                        <Link href="/register" className="hover:text-teal-700">
                            Register
                        </Link>
                    </div>
                </div>
            </header>

            <div className="flex-1 flex items-center justify-center px-4 py-12">
                <div className="w-full max-w-md bg-white border border-gray-200 rounded-xl shadow-sm p-8">
                    <h1 className="text-xl font-bold text-center text-gray-800 mb-6">
                        Masuk ke Akun
                    </h1>

                    {flash?.success && (
                        <div className="mb-4 rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-800">
                            {flash.success}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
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
                                placeholder="••••••••"
                                className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm focus:border-teal-500 focus:outline-none"
                                required
                            />
                            {errors.password && (
                                <p className="mt-1 text-xs text-red-600">{errors.password}</p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-semibold py-2.5 text-sm transition disabled:opacity-50 cursor-pointer"
                        >
                            {processing ? 'Memproses...' : 'Masuk'}
                        </button>
                    </form>

                    <p className="mt-5 text-center text-sm text-gray-600">
                        Belum punya akun?{' '}
                        <Link href="/register" className="text-teal-700 font-semibold hover:underline">
                            Daftar
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}