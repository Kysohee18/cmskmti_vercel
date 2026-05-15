import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import PublicLayout from '@/components/layout/PublicLayout';
import { activeCabinet, divisions, latestPosts, settings } from '@/data/mockData';

export default function Home() {
    const observerRef = useRef<IntersectionObserver | null>(null);

    useEffect(() => {
        document.title = `Beranda — ${settings.site_name || 'KMTI'}`;

        observerRef.current = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-fade-in');
                        entry.target.classList.remove('opacity-0', 'translate-y-10');
                        observerRef.current?.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1, rootMargin: '50px' }
        );

        document.querySelectorAll('.animate-on-scroll').forEach((el) =>
            observerRef.current?.observe(el)
        );

        return () => observerRef.current?.disconnect();
    }, []);

    return (
        <PublicLayout>
            <div className="antialiased scroll-smooth">

                {/* ── Hero ── */}
                <section className="relative flex items-center w-full py-5 lg:pb-20 lg:px-5">
                    <div className="container w-full px-4 mx-auto">
                        <div className="mx-auto text-center max-w-7xl">
                            <div className="bg-gradient-primary rounded-[3rem] p-12 md:px-20 md:py-32 animate-fade-in depth-xl select-none">
                                <div className="inline-block px-4 py-2 mb-6 text-sm font-medium text-white rounded-full bg-white/20 backdrop-blur-sm">
                                    KMTI UMY
                                </div>
                                <h1 className="mb-6 font-sans text-4xl font-medium leading-none tracking-tighter text-white sm:text-5xl md:text-6xl lg:text-8xl">
                                    Keluarga Mahasiswa<br />Teknologi Informasi
                                </h1>
                                <p className="max-w-3xl mx-auto mb-6 text-lg lg:mb-12 md:text-xl text-white/90">
                                    {settings.site_description}
                                </p>
                                <div className="flex flex-col justify-center gap-4 sm:flex-row">
                                    <a href="#divisions"
                                        className="inline-flex items-center justify-center px-8 py-3 font-medium transition-all duration-200 transform bg-white text-primary-600 rounded-2xl hover:bg-accent-400 hover:text-white hover:scale-105">
                                        Lihat Divisi
                                        <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                        </svg>
                                    </a>
                                    <a href="#contact"
                                        className="inline-flex items-center justify-center px-8 py-3 font-medium text-white transition-all duration-200 border border-white bg-white/10 backdrop-blur-sm rounded-2xl hover:bg-white hover:text-primary-600">
                                        Hubungi Kami
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── About ── */}
                <section id="about" className="py-16 md:py-24 bg-neutral-50 dark:bg-neutral-800/50 lg:px-5">
                    <div className="container px-4 mx-auto">
                        <div className="max-w-4xl mx-auto mb-12 text-center opacity-0 translate-y-10 transition-all duration-700 animate-on-scroll">
                            <h2 className="mb-4 font-sans text-3xl font-medium md:text-5xl text-neutral-900 dark:text-white">
                                Apa itu KMTI?
                            </h2>
                            <p className="text-lg text-neutral-600 dark:text-neutral-400">
                                KMTI merupakan wadah yang menjadi rumah bagi seluruh mahasiswa Teknologi Informasi
                                untuk mengembangkan skill, networking, dan kontribusi positif bagi masyarakat.
                            </p>
                        </div>
                        <div className="grid max-w-4xl gap-6 mx-auto md:grid-cols-2">
                            <div className="p-8 bg-white dark:bg-neutral-900/20 rounded-2xl depth-s hover:depth-l opacity-0 translate-y-10 transition-all duration-300 animate-on-scroll">
                                <h3 className="mb-3 text-xl font-medium text-primary-700 dark:text-primary-400">Pengembangan Mahasiswa</h3>
                                <p className="text-neutral-600 dark:text-neutral-400">
                                    Berbagai program kerja dirancang untuk mengasah kemampuan hard skill dan soft skill mahasiswa di bidang teknologi informasi.
                                </p>
                            </div>
                            <div className="p-8 bg-white dark:bg-neutral-900/20 rounded-2xl depth-s hover:depth-l opacity-0 translate-y-10 transition-all duration-300 animate-on-scroll">
                                <h3 className="mb-3 text-xl font-medium text-primary-700 dark:text-primary-400">Kegiatan Mahasiswa</h3>
                                <p className="text-neutral-600 dark:text-neutral-400">
                                    Workshop, kompetisi, seminar, dan berbagai kegiatan menarik yang membangun karakter dan kompetensi mahasiswa IT.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── Divisions ── */}
                {divisions.length > 0 && (
                    <section id="divisions" className="py-16 md:py-24 lg:px-10 bg-neutral-50 dark:bg-neutral-800/30">
                        <div className="container px-4 mx-auto">
                            <div className="mb-12 text-center opacity-0 translate-y-10 transition-all duration-700 animate-on-scroll">
                                <h2 className="mb-4 font-sans text-3xl font-medium md:text-5xl text-neutral-900 dark:text-white">
                                    Bergerak bersama<br />Kabinet {activeCabinet.name}
                                </h2>
                                {activeCabinet.logo_url && (
                                    <div className="flex justify-center mb-6 mt-4">
                                        <img src={activeCabinet.logo_url} alt={`Logo ${activeCabinet.name}`}
                                            className="h-96 w-auto object-contain drop-shadow-lg transform hover:scale-105 transition-transform duration-300" />
                                    </div>
                                )}
                                <p className="max-w-2xl mx-auto text-lg text-neutral-600 dark:text-neutral-400">
                                    Kenali divisi-divisi kami yang bekerja sama untuk kemajuan KMTI
                                </p>
                            </div>

                            <div className="grid max-w-5xl gap-8 mx-auto md:grid-cols-2">
                                {divisions.map((division, index) => {
                                    const colors = [
                                        'from-blue-600 to-indigo-700',
                                        'from-emerald-600 to-teal-700',
                                        'from-violet-600 to-purple-700',
                                        'from-orange-500 to-pink-600',
                                        'from-cyan-600 to-blue-700',
                                        'from-rose-600 to-red-700',
                                    ];
                                    const colorClass = colors[index % colors.length];

                                    return (
                                        <div key={division.id}
                                            className="group relative flex flex-col p-8 bg-neutral-900 border border-neutral-100 dark:border-neutral-800 rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 opacity-0 translate-y-10 animate-on-scroll overflow-hidden h-96"
                                            style={{ transitionDelay: `${index * 100}ms` }}>

                                            {division.logo_url && !division.logo_url.includes('placeholders') ? (
                                                <>
                                                    <div className="absolute inset-0 z-0">
                                                        <img src={division.logo_url} alt={division.name}
                                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                                    </div>
                                                    <div className={`absolute inset-0 z-10 bg-gradient-to-t ${colorClass} opacity-80 mix-blend-multiply transition-opacity duration-300 group-hover:opacity-90`}></div>
                                                    <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                                                </>
                                            ) : (
                                                <div className={`absolute inset-0 z-0 bg-gradient-to-br ${colorClass}`}></div>
                                            )}

                                            <div className="relative z-20 flex flex-col h-full text-white">
                                                <div className="self-end p-2 mb-auto rounded-full border border-white/20 text-white/80 group-hover:text-white group-hover:border-white/50 group-hover:bg-white/10 transition-all duration-300">
                                                    <svg className="w-6 h-6 transform group-hover:rotate-45 transition-transform duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" />
                                                    </svg>
                                                </div>
                                                <div>
                                                    <h3 className="mb-3 text-3xl font-bold tracking-tight text-white drop-shadow-md">{division.name}</h3>
                                                    <p className="mb-6 text-white/90 leading-relaxed line-clamp-3 drop-shadow-sm font-light">{division.description}</p>
                                                </div>
                                                <div className="mt-4 pt-4 border-t border-white/20 flex items-center gap-4">
                                                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/20 backdrop-blur-md text-xs font-semibold text-white border border-white/20">
                                                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                                        </svg>
                                                        {division.member_count} Anggota
                                                    </div>
                                                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/20 backdrop-blur-md text-xs font-semibold text-white border border-white/20">
                                                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                                        </svg>
                                                        {division.programs_count} Program
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Clickable overlay */}
                                            <Link to={`/divisions/${division.slug}`}
                                                className="absolute inset-0 z-30 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 rounded-3xl">
                                                <span className="sr-only">Lihat detail {division.name}</span>
                                            </Link>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </section>
                )}

                {/* ── Latest News ── */}
                {latestPosts.length > 0 && (
                    <section id="news" className="py-16 md:py-24 lg:px-5">
                        <div className="container px-4 mx-auto">
                            <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6 opacity-0 translate-y-10 transition-all duration-700 animate-on-scroll">
                                <div className="text-center md:text-left">
                                    <h2 className="mb-2 font-sans text-3xl font-medium md:text-5xl text-neutral-900 dark:text-white">Berita Terkini</h2>
                                    <p className="text-lg text-neutral-600 dark:text-neutral-400">Update terbaru seputar kegiatan dan informasi KMTI</p>
                                </div>
                            </div>

                            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                                {latestPosts.map((post, index) => (
                                    <div key={post.id}
                                        className="group flex flex-col h-full overflow-hidden bg-white dark:bg-neutral-900/20 border border-neutral-100 dark:border-neutral-800 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 opacity-0 translate-y-10 animate-on-scroll"
                                        style={{ transitionDelay: `${index * 100}ms` }}>
                                        <div className="relative overflow-hidden aspect-[16/10] bg-gradient-card">
                                            {post.cover_image ? (
                                                <img src={post.cover_image} alt={post.title}
                                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center bg-gradient-primary">
                                                    <span className="text-white/40 text-6xl font-bold">K</span>
                                                </div>
                                            )}
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
                                            <div className="absolute bottom-4 left-4 right-4">
                                                <div className="inline-flex items-center px-3 py-1 mb-2 text-xs font-medium text-white bg-primary-600/90 backdrop-blur-sm rounded-full">
                                                    Artikel
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex flex-col flex-1 p-6">
                                            <div className="flex items-center gap-4 mb-3 text-xs text-neutral-500 dark:text-neutral-400">
                                                <span className="flex items-center gap-1">
                                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                    </svg>
                                                    {post.published_at}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                    </svg>
                                                    {post.reading_time} min baca
                                                </span>
                                            </div>
                                            <h3 className="mb-3 text-xl font-bold leading-tight text-neutral-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors line-clamp-2">
                                                {post.title}
                                            </h3>
                                            <p className="flex-1 mb-4 text-sm text-neutral-600 dark:text-neutral-400 line-clamp-3">{post.excerpt}</p>
                                            <div className="flex items-center justify-between pt-4 mt-auto border-t border-neutral-100 dark:border-neutral-800">
                                                <span className="text-xs font-medium text-neutral-900 dark:text-white">Oleh {post.author}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                )}

                {/* ── CTA ── */}
                <section id="contact" className="py-16 md:py-24 lg:px-5">
                    <div className="container px-4 mx-auto">
                        <div className="p-20 mx-auto text-center max-w-7xl bg-gradient-primary rounded-3xl depth-l hover:depth-xl opacity-0 translate-y-10 transition-all duration-700 animate-on-scroll">
                            <h2 className="mb-6 font-sans text-3xl font-medium tracking-tighter text-white md:text-6xl">
                                Kolaborasi dengan Kami
                            </h2>
                            <p className="max-w-2xl mx-auto mb-8 text-lg text-white/90">
                                Tertarik untuk berkolaborasi dalam event, workshop, atau sponsorship?
                                Mari bergerak bersama membangun ekosistem IT yang lebih baik.
                            </p>
                            {settings.contact_email && (
                                <a href={`mailto:${settings.contact_email}`}
                                    className="inline-flex items-center justify-center px-8 py-3 font-medium transition-all duration-200 transform bg-white text-primary-600 rounded-2xl hover:bg-accent-400 hover:text-white hover:scale-105">
                                    Hubungi Kami
                                    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                    </svg>
                                </a>
                            )}
                        </div>
                    </div>
                </section>

            </div>
        </PublicLayout>
    );
}
