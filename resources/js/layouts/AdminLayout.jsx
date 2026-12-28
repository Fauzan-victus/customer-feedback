import { Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function AdminLayout({ children, fullScreen = false }) {
    const LOGO_SRC = '/images/logo.png';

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
        {
            label: 'Dashboard',
            href: '/admin/dashboard',
            active: url.startsWith('/admin/dashboard'),
            icon: (
                <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
                </svg>
            ),
        },
        {
            label: 'Kelola Layanan',
            href: '/admin/services',
            active: url.startsWith('/admin/services'),
            icon: (
                <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.429 9.75L2.25 12l4.179 2.25m0-4.5l5.571 3 5.571-3m-11.142 0L2.25 7.5 12 2.25l9.75 5.25-4.179 2.25m0 0L21.75 12l-4.179 2.25m0 0l4.179 2.25L12 21.75 2.25 16.5l4.179-2.25m11.142 0l-5.571 3-5.571-3" />
                </svg>
            ),
        },
        {
            label: 'Keluhan & Saran',
            href: '/admin/complaints',
            active: url.startsWith('/admin/complaints'),
            icon: (
                <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
                </svg>
            ),
        },
        {
            label: 'Kelola Pelanggan',
            href: '/admin/customers',
            active: url.startsWith('/admin/customers'),
            icon: (
                <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                </svg>
            ),
        },
    ];

    const SidebarContent = ({ onNavigate }) => (
        <div className="flex flex-col h-full">
            {/* Brand Header */}
            <div className="h-16 px-5 flex items-center border-b border-slate-100 shrink-0">
                <Link
                    href="/admin/dashboard"
                    onClick={onNavigate}
                    className="flex items-center gap-3 group"
                >
                    {!logoError ? (
                        <img
                            src="/images/logo.png"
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
                        <div className="flex items-center gap-1.5">
                            <span className="font-bold text-slate-900 text-sm tracking-tight">
                                Seven Smarts
                            </span>
                            <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-900 text-white px-1.5 py-0.5 rounded">
                                Admin
                            </span>
                        </div>
                        <span className="block text-[11px] text-slate-400 font-medium">
                            Feedback System
                        </span>
                    </div>
                </Link>
            </div>

            {/* Menu Navigasi */}
            <div className="flex-1 overflow-y-auto px-3.5 py-5">
                <p className="px-3 mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Menu Utama
                </p>
                <nav className="space-y-1">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            onClick={onNavigate}
                            className={`group flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm transition ${
                                item.active
                                    ? 'bg-teal-50 text-teal-800 font-semibold border border-teal-200/70'
                                    : 'text-slate-600 font-medium hover:bg-slate-100/80 hover:text-slate-900'
                            }`}
                        >
                            <span
                                className={
                                    item.active
                                        ? 'text-teal-700'
                                        : 'text-slate-400 group-hover:text-slate-600'
                                }
                            >
                                {item.icon}
                            </span>
                            <span>{item.label}</span>
                        </Link>
                    ))}
                </nav>
            </div>

            {/* Profil Admin & Tombol Keluar */}
            <div className="p-4 border-t border-slate-100 shrink-0">
                <div className="flex items-center gap-3 px-2 mb-3">
                    <div className="w-9 h-9 rounded-full bg-teal-50 border border-teal-200 text-teal-800 flex items-center justify-center text-xs font-bold shrink-0">
                        {getInitials(auth?.user?.name)}
                    </div>
                    <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-900 truncate">
                            {auth?.user?.name}
                        </p>
                        <p className="text-xs text-slate-400 truncate">
                            {auth?.user?.email}
                        </p>
                    </div>
                </div>

                <button
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 text-slate-600 text-xs font-semibold transition cursor-pointer"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
                    </svg>
                    <span>Keluar</span>
                </button>
            </div>
        </div>
    );

    return (
        <div
            className={`bg-slate-50 flex flex-col lg:flex-row ${
                fullScreen ? 'min-h-screen lg:h-screen lg:overflow-hidden' : 'min-h-screen'
            }`}
        >
            {/* Sidebar Kiri (Desktop) */}
            <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen bg-white border-r border-slate-200/80 z-30">
                <SidebarContent />
            </aside>

            {/* Header Atas Khusus Mobile / Tablet */}
            <header className="lg:hidden sticky top-0 z-40 shrink-0 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
                <div className="px-4 h-15 flex items-center justify-between">
                    <Link href="/admin/dashboard" className="flex items-center gap-2.5">
                        {!logoError ? (
                            <img
                                src="/images/logo.png"
                                alt="Logo CV Seven Smarts Indonesia"
                                onError={() => setLogoError(true)}
                                className="h-8 w-auto object-contain rounded-lg"
                            />
                        ) : (
                            <div className="w-8 h-8 rounded-lg bg-teal-700 text-white flex items-center justify-center font-bold text-xs">
                                7S
                            </div>
                        )}
                        <span className="font-bold text-slate-900 text-sm">Seven Smarts</span>
                        <span className="text-[10px] font-bold uppercase bg-slate-900 text-white px-1.5 py-0.5 rounded">
                            Admin
                        </span>
                    </Link>

                    <button
                        type="button"
                        onClick={() => setMobileMenuOpen(true)}
                        className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer"
                        aria-label="Buka Menu"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                </div>
            </header>

            {/* Drawer Sidebar Mobile */}
            {mobileMenuOpen && (
                <div className="lg:hidden fixed inset-0 z-50 flex">
                    <div
                        className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
                        onClick={() => setMobileMenuOpen(false)}
                    />
                    <div className="relative w-64 max-w-[80vw] bg-white h-full shadow-xl z-10 flex flex-col">
                        <button
                            type="button"
                            onClick={() => setMobileMenuOpen(false)}
                            className="absolute top-4 right-3 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                            aria-label="Tutup Menu"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                        <SidebarContent onNavigate={() => setMobileMenuOpen(false)} />
                    </div>
                </div>
            )}

            {/* Area Konten Kanan */}
            <div
                className={`flex-1 flex flex-col min-w-0 ${
                    fullScreen ? 'lg:h-screen lg:overflow-hidden' : ''
                }`}
            >
                <main
                    className={`flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 ${
                        fullScreen
                            ? 'py-4 sm:py-5 lg:min-h-0 lg:flex lg:flex-col'
                            : 'py-8'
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
                    className={`border-t border-slate-200/70 bg-white py-4 px-4 sm:px-6 lg:px-8 ${
                        fullScreen ? 'lg:hidden' : ''
                    }`}
                >
                    <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
                        <span>© {new Date().getFullYear()} CV Seven Smarts Indonesia</span>
                        <span>Admin Dashboard · Customer Feedback &amp; Rating System</span>
                    </div>
                </footer>
            </div>
        </div>
    );
}