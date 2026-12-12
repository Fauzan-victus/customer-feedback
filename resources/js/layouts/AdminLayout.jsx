import { Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function AdminLayout({ children, fullScreen = false }) {
    const { auth, flash } = usePage().props;
    const { url } = usePage();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [logoError, setLogoError] = useState(false);

    const handleLogout = (e) => {
        e.preventDefault();
        router.post('/logout');
    };

    const getInitials = (name = '') =>
        name
            .split(' ')
            .slice(0, 2)
            .map((part) => part[0])
            .join('')
            .toUpperCase();

    const navItems = [
        { label: 'Dashboard', href: '/admin/dashboard', active: url.startsWith('/admin/dashboard') },
        { label: 'Kelola Layanan', href: '/admin/services', active: url.startsWith('/admin/services') },
        { label: 'Keluhan & Saran', href: '/admin/complaints', active: url.startsWith('/admin/complaints') },
    ];

    return (
        <div
            className={`bg-slate-50 flex flex-col ${
                fullScreen ? 'min-h-screen lg:h-screen lg:overflow-hidden' : 'min-h-screen'
            }`}
        >
            {/* Sticky Glass Navbar */}
            <header className="sticky top-0 z-40 shrink-0 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
                    {/* Brand + Badge Admin */}
                    <Link href="/admin/dashboard" className="flex items-center gap-3 group">
                        {!logoError ? (
                            <img
                                src="/images/logo-sevensmarts.png"
                                alt="Logo CV Seven Smarts Indonesia"
                                onError={() => setLogoError(true)}
                                className="h-9 w-auto object-contain rounded-lg"
                            />
                        ) : (
                            <div className="w-9 h-9 rounded-xl bg-teal-700 text-white flex items-center justify-center font-bold text-sm shadow-xs">
                                7S
                            </div>
                        )}
                        <div className="leading-tight">
                            <div className="flex items-center gap-2">
                                <span className="font-bold text-slate-900 text-sm sm:text-base tracking-tight">
                                    Seven Smarts
                                </span>
                                <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-900 text-white px-2 py-0.5 rounded-md">
                                    Admin
                                </span>
                            </div>
                            <span className="block text-[11px] text-slate-500 font-medium">
                                Manajemen Layanan &amp; Feedback
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-1.5">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition ${
                                    item.active
                                        ? 'bg-teal-50 text-teal-800 font-semibold'
                                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                                }`}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    {/* Admin Profile & Logout */}
                    <div className="hidden md:flex items-center gap-3">
                        <div className="flex items-center gap-2.5 pr-3 border-r border-slate-200">
                            <div className="w-8 h-8 rounded-full bg-teal-50 border border-teal-200 text-teal-800 flex items-center justify-center text-xs font-bold">
                                {getInitials(auth?.user?.name)}
                            </div>
                            <span className="text-sm font-medium text-slate-700 max-w-[140px] truncate">
                                {auth?.user?.name}
                            </span>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="px-3 py-1.5 rounded-lg text-sm font-medium text-slate-600 hover:text-red-600 hover:bg-red-50 transition cursor-pointer"
                        >
                            Keluar
                        </button>
                    </div>

                    {/* Mobile Hamburger */}
                    <button
                        type="button"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer"
                        aria-label="Menu"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            {mobileMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Dropdown */}
                {mobileMenuOpen && (
                    <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`block px-3 py-2 rounded-lg text-sm font-medium ${
                                    item.active
                                        ? 'bg-teal-50 text-teal-800 font-semibold'
                                        : 'text-slate-600 hover:bg-slate-50'
                                }`}
                            >
                                {item.label}
                            </Link>
                        ))}
                        <div className="pt-2 mt-2 border-t border-slate-100 flex items-center justify-between px-3">
                            <span className="text-xs font-medium text-slate-500">
                                {auth?.user?.name}
                            </span>
                            <button
                                onClick={handleLogout}
                                className="text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                            >
                                Keluar
                            </button>
                        </div>
                    </div>
                )}
            </header>

            {/* Main Content */}
            <main
                className={`flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 ${
                    fullScreen
                        ? 'py-4 sm:py-5 lg:min-h-0 lg:flex lg:flex-col'
                        : 'py-8 sm:py-10'
                }`}
            >
                {flash?.success && (
                    <div className="mb-4 shrink-0 flex items-center gap-3 rounded-xl bg-emerald-50 border border-emerald-200/80 px-4 py-3 text-sm text-emerald-900 shadow-2xs">
                        <svg className="w-5 h-5 text-emerald-600 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>{flash.success}</span>
                    </div>
                )}

                {flash?.error && (
                    <div className="mb-4 shrink-0 flex items-center gap-3 rounded-xl bg-red-50 border border-red-200/80 px-4 py-3 text-sm text-red-900 shadow-2xs">
                        <svg className="w-5 h-5 text-red-600 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                        </svg>
                        <span>{flash.error}</span>
                    </div>
                )}

                {children}
            </main>

            {/* Footer (disembunyikan pada mode fullScreen desktop agar pas 1 layar) */}
            <footer
                className={`border-t border-slate-200/70 bg-white py-5 px-4 sm:px-6 ${
                    fullScreen ? 'lg:hidden' : ''
                }`}
            >
                <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
                    <span>© {new Date().getFullYear()} CV Seven Smarts Indonesia</span>
                    <span>Admin Dashboard · Customer Feedback &amp; Rating System</span>
                </div>
            </footer>
        </div>
    );
}