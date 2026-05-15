import { useState } from 'react';
import { Link } from 'react-router-dom';
import ThemeToggle from '@/components/ui/ThemeToggle';
import logoKMTI from '@/LogoKMTI.png';

interface Settings {
    site_name?: string;
}

const navItems = [
    { name: 'Beranda', href: '/' },
    { name: 'Tentang', href: '/#about' },
    { name: 'Divisi', href: '/#divisions' },
    { name: 'Kontak', href: '/#contact' },
];

export default function Navbar({ settings }: { settings?: Settings }) {
    const [open, setOpen] = useState(false);

    return (
        <nav className="sticky top-0 left-0 right-0 z-50 border-b lg:px-10 bg-white/70 dark:bg-neutral-900/70 backdrop-blur-md shadow-soft border-neutral-200 dark:border-neutral-800">
            <div className="container px-4 mx-auto">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-3">
                        <img src={logoKMTI} alt="Logo KMTI" className="h-10 w-auto object-contain" />
                    </Link>

                    {/* Desktop Menu */}
                    <div className="items-center hidden space-x-1 md:flex">
                        {navItems.map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                className="px-4 py-2 text-sm font-medium transition-all duration-300 rounded-full text-neutral-700 dark:text-neutral-300 hover:text-accent-600 dark:hover:text-accent-400 hover:bg-neutral-50 dark:hover:bg-neutral-900/20"
                            >
                                {item.name}
                            </a>
                        ))}
                        <ThemeToggle />
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="flex items-center gap-2 md:hidden">
                        <ThemeToggle />
                        <button
                            onClick={() => setOpen(!open)}
                            className="relative w-10 h-10 flex items-center justify-center text-neutral-700 dark:text-neutral-300 focus:outline-none"
                            aria-label="Toggle menu"
                        >
                            <div className="flex flex-col items-center justify-center w-6 gap-1.5 transition-all duration-300">
                                <span className={`block w-6 h-0.5 bg-current transition-all duration-300 ease-in-out transform ${open ? 'rotate-45 translate-y-2' : ''}`}></span>
                                <span className={`block w-6 h-0.5 bg-current transition-all duration-300 ease-in-out ${open ? 'opacity-0' : ''}`}></span>
                                <span className={`block w-6 h-0.5 bg-current transition-all duration-300 ease-in-out transform ${open ? '-rotate-45 -translate-y-2' : ''}`}></span>
                            </div>
                        </button>
                    </div>
                </div>

                {/* Mobile Menu Dropdown */}
                <div
                    className={`fixed inset-0 z-[60] flex flex-col justify-start w-full min-h-screen px-10 py-20 space-y-5 bg-white dark:bg-neutral-900 md:hidden transition-all duration-500 ease-in-out ${open
                        ? 'opacity-100 translate-y-0 pointer-events-auto'
                        : 'opacity-0 -translate-y-full pointer-events-none'
                        }`}
                >
                    <button
                        onClick={() => setOpen(false)}
                        className="absolute top-4 right-4 p-4 text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white transition-colors"
                    >
                        <div className="flex flex-col items-center justify-center w-8 gap-2">
                            <span className="block w-8 h-0.5 bg-current rotate-45 translate-y-1.5"></span>
                            <span className="block w-8 h-0.5 bg-current -rotate-45 -translate-y-1"></span>
                        </div>
                    </button>

                    <div className="flex flex-col space-y-2">
                        {navItems.map((item, index) => (
                            <a
                                key={item.href}
                                href={item.href}
                                className={`block px-7 py-5 text-2xl font-bold transition-all duration-500 text-neutral-800 dark:text-neutral-100 hover:text-primary-600 dark:hover:text-primary-400 rounded-2xl hover:bg-primary-50 dark:hover:bg-primary-900/10 ${open ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}
                                style={{ transitionDelay: `${index * 50}ms` }}
                                onClick={() => setOpen(false)}
                            >
                                <div className="flex items-center justify-between">
                                    {item.name}
                                    <svg className="w-6 h-6 opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </div>
                            </a>
                        ))}
                    </div>

                    <div className={`mt-auto pb-10 transition-all duration-700 delay-300 ${open ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                        <div className="p-8 rounded-3xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-100 dark:border-neutral-700/50">
                            <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-4 font-medium uppercase tracking-wider">Hubungi Kami</p>
                            <p className="text-lg font-semibold text-neutral-800 dark:text-neutral-200">kmti.ft@umy.ac.id</p>
                            <p className="text-neutral-500 dark:text-neutral-400 mt-2">Gedung F3 Lantai 1, Kampus Terpadu UMY</p>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}
