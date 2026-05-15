import { useState, useEffect } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import PublicLayout from '@/components/layout/PublicLayout';
import { divisionDetails, settings } from '@/data/mockData';

export default function DivisionDetail() {
    const { slug } = useParams<{ slug: string }>();
    const [highlightedMemberId, setHighlightedMemberId] = useState<number | null>(null);

    const data = slug ? divisionDetails[slug] : null;

    useEffect(() => {
        if (data) {
            document.title = `${data.division.name} — ${settings.site_name || 'KMTI'}`;
        }
    }, [data]);

    if (!data) return <Navigate to="/" replace />;

    const { division, members, programs } = data;

    const scrollToMember = (memberId: number) => {
        const el = document.getElementById(`member-${memberId}`);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            setHighlightedMemberId(memberId);
            setTimeout(() => setHighlightedMemberId(null), 2500);
        }
    };

    const statusColor: Record<string, string> = {
        blue: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
        green: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
        red: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
        gray: 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400',
    };

    return (
        <PublicLayout>
            <div className="antialiased scroll-smooth font-sans">

                {/* ── Hero ── */}
                <section className="relative py-16 overflow-hidden md:py-24 bg-gradient-primary">
                    {division.logo_url && (
                        <div className="absolute inset-0 z-0 select-none flex justify-center items-center">
                            <img src={division.logo_url} alt={division.name}
                                className="object-cover w-full h-full opacity-20" />
                            <div className="absolute inset-0 bg-gradient-to-b from-primary-900/80 via-primary-800/70 to-primary-900/90 mix-blend-multiply"></div>
                        </div>
                    )}

                    <div className="container relative z-10 px-4 mx-auto">
                        <div className="max-w-4xl mx-auto text-center">
                            {/* Breadcrumb */}
                            <div className="flex items-center justify-center mb-6 space-x-2 text-sm text-white/80 animate-fade-in">
                                <Link to="/" className="transition-colors hover:text-white">Beranda</Link>
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                                <span className="text-white">Divisi</span>
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                                <span className="text-white">{division.name}</span>
                            </div>

                            <div className="animate-fade-in">
                                {division.logo_url && (
                                    <div className="relative mx-auto mb-6 w-32 h-32 md:w-40 md:h-40 bg-white rounded-full p-2 shadow-xl ring-4 ring-white/20">
                                        <img src={division.logo_url} alt={division.name}
                                            className="w-full h-full object-contain rounded-full" />
                                    </div>
                                )}
                                <h1 className="mb-4 font-sans text-4xl font-medium tracking-tight text-white md:text-6xl drop-shadow-md">
                                    {division.name}
                                </h1>
                                <p className="mb-6 text-lg text-white/90 drop-shadow-sm">
                                    Kabinet {division.cabinet.name} • {division.cabinet.period}
                                </p>
                                <p className="max-w-2xl mx-auto mb-8 text-lg leading-relaxed text-white/90 drop-shadow-sm">
                                    {division.description}
                                </p>
                            </div>

                            <div className="flex flex-wrap justify-center gap-6 animate-fade-in">
                                <div className="px-6 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-lg hover:bg-white/20 transition-colors">
                                    <div className="text-2xl font-bold text-white">{division.member_count}</div>
                                    <div className="text-sm text-white/80">Anggota</div>
                                </div>
                                <div className="px-6 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-lg hover:bg-white/20 transition-colors">
                                    <div className="text-2xl font-bold text-white">{division.programs_count}</div>
                                    <div className="text-sm text-white/80">Program Kerja</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── Members ── */}
                {members.length > 0 && (
                    <section className="py-16 md:py-24">
                        <div className="container px-4 mx-auto">
                            <div className="mb-12 text-center">
                                <h2 className="mb-4 font-sans text-3xl font-medium md:text-5xl text-neutral-900 dark:text-white">Anggota Divisi</h2>
                                <p className="max-w-2xl mx-auto text-lg text-neutral-600 dark:text-neutral-400">
                                    Tim solid yang bergerak bersama untuk mencapai visi divisi
                                </p>
                            </div>

                            <div className="grid max-w-6xl gap-8 mx-auto sm:grid-cols-2 lg:grid-cols-3">
                                {members.map((member, index) => (
                                    <div key={member.id} id={`member-${member.id}`}
                                        className={`transition-all duration-300 transform bg-white border dark:bg-neutral-800 rounded-2xl group ${highlightedMemberId === member.id
                                            ? 'ring-4 ring-primary-500/50 ring-offset-4 scale-105 shadow-2xl z-10 border-primary-500'
                                            : 'border-transparent dark:border-neutral-700 shadow-soft hover:shadow-card-hover hover:scale-105 depth-s hover:depth-l'
                                            }`}
                                        style={{ animationDelay: `${index * 50}ms` }}>
                                        <div className="p-6 pb-4">
                                            <div className="relative mx-auto mb-4 overflow-hidden rounded-2xl aspect-square bg-gradient-card">
                                                {member.photo_url ? (
                                                    <img src={member.photo_url} alt={member.name}
                                                        className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-110" />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center bg-gradient-primary">
                                                        <span className="text-white text-4xl font-bold">
                                                            {member.name.charAt(0).toUpperCase()}
                                                        </span>
                                                    </div>
                                                )}
                                            </div>
                                            <h3 className="mb-1 text-lg font-medium text-center text-neutral-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                                                {member.name}
                                            </h3>
                                            <p className="mb-3 text-sm text-center text-neutral-600 dark:text-neutral-400">{member.position}</p>
                                            {member.instagram_url && (
                                                <div className="flex justify-center">
                                                    <a href={member.instagram_url} target="_blank" rel="noopener noreferrer"
                                                        className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium transition-all duration-200 rounded-lg text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20 hover:bg-primary-100 dark:hover:bg-primary-900/30">
                                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                                        </svg>
                                                        Instagram
                                                    </a>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                )}

                {/* ── Programs ── */}
                {programs.length > 0 && (
                    <section className="py-16 md:py-24 bg-neutral-50 dark:bg-neutral-800/50">
                        <div className="container px-4 mx-auto">
                            <div className="mb-12 text-center">
                                <h2 className="mb-4 font-sans text-3xl font-medium md:text-5xl text-neutral-900 dark:text-white">Program Kerja</h2>
                                <p className="max-w-2xl mx-auto text-lg text-neutral-600 dark:text-neutral-400">
                                    Berbagai program yang dirancang untuk mencapai tujuan divisi
                                </p>
                            </div>

                            <div className="grid max-w-6xl gap-6 mx-auto md:grid-cols-2 lg:grid-cols-3">
                                {programs.map((program, index) => (
                                    <div key={program.id}
                                        className="flex flex-col h-full overflow-hidden transition-all duration-300 transform bg-white border border-transparent dark:bg-neutral-800 rounded-2xl shadow-soft hover:shadow-card-hover hover:scale-[1.02] group dark:border-neutral-700 depth-s hover:depth-l"
                                        style={{ animationDelay: `${index * 100}ms` }}>
                                        <div className="relative h-52 overflow-hidden bg-gradient-card shrink-0">
                                            <div className="absolute inset-0 bg-neutral-900/10 group-hover:bg-transparent transition-colors duration-300 z-10"></div>
                                            {program.cover_image ? (
                                                <img src={program.cover_image} alt={program.title}
                                                    className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center bg-gradient-primary">
                                                    <span className="text-white/30 text-6xl font-bold">K</span>
                                                </div>
                                            )}
                                            <div className="absolute top-3 right-3 z-20">
                                                <span className={`px-3 py-1 text-xs font-bold rounded-full backdrop-blur-md shadow-sm border border-white/20 ${statusColor[program.status_color] ?? statusColor.gray}`}>
                                                    {program.status_label}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="flex flex-col flex-grow p-6">
                                            {program.start_date && (
                                                <div className="flex items-center gap-2 mb-3 text-xs font-medium tracking-wide text-neutral-500 dark:text-neutral-400 uppercase">
                                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                    </svg>
                                                    <span>{program.start_date}{program.end_date ? ` — ${program.end_date}` : ''}</span>
                                                </div>
                                            )}
                                            <h3 className="mb-3 text-xl font-semibold leading-tight text-neutral-900 dark:text-white">{program.title}</h3>
                                            <p className="mb-6 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 line-clamp-6">{program.description}</p>

                                            {program.pic.length > 0 && (
                                                <div className="mt-auto pt-5 border-t border-neutral-100 dark:border-neutral-700/50">
                                                    <div className="flex items-center gap-2 mb-3">
                                                        <svg className="w-3.5 h-3.5 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                                        </svg>
                                                        <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Tim Pelaksana</span>
                                                    </div>
                                                    <div className="flex flex-col gap-2">
                                                        {program.pic.map((person, idx) => (
                                                            <button key={idx} onClick={() => scrollToMember(person.id)}
                                                                className="flex items-center w-full gap-3 p-2 text-left transition-all duration-200 rounded-xl bg-neutral-50 dark:bg-neutral-800/50 hover:bg-white dark:hover:bg-neutral-800 border border-transparent hover:border-primary-200 dark:hover:border-primary-800 group/pic shadow-sm hover:shadow-md">
                                                                <div className="flex flex-col min-w-0">
                                                                    <span className="text-xs font-medium truncate text-neutral-700 dark:text-neutral-200 group-hover/pic:text-primary-600 dark:group-hover/pic:text-primary-400 transition-colors">
                                                                        {person.name}
                                                                    </span>
                                                                    <span className="text-[10px] text-neutral-500 truncate">{person.role}</span>
                                                                </div>
                                                                <svg className="w-4 h-4 ml-auto text-neutral-300 transform opacity-0 -translate-x-2 group-hover/pic:opacity-100 group-hover/pic:translate-x-0 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                                                </svg>
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                )}

                {/* ── CTA ── */}
                <section className="py-16 md:py-20 bg-gradient-to-b from-neutral-50 to-transparent dark:bg-neutral-800/50">
                    <div className="container px-4 mx-auto">
                        <div className="max-w-6xl p-12 mx-auto text-center md:p-16 bg-gradient-primary rounded-3xl depth-l hover:depth-xl">
                            <h2 className="mb-4 font-sans text-3xl font-medium tracking-tighter text-white md:text-5xl">Tertarik Bergabung?</h2>
                            <p className="max-w-2xl mx-auto mb-8 text-lg text-white/90">
                                Kami selalu terbuka untuk anggota baru yang bersemangat berkontribusi
                            </p>
                            <Link to="/"
                                className="inline-flex items-center justify-center px-8 py-3 font-medium transition-all duration-200 transform bg-white text-primary-600 rounded-2xl hover:bg-accent-400 hover:text-white hover:scale-105">
                                Kembali ke Beranda
                                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                                </svg>
                            </Link>
                        </div>
                    </div>
                </section>

            </div>
        </PublicLayout>
    );
}
