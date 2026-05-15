// ============================================================
// MOCK DATA — replace with real API calls when backend is ready
// ============================================================

export interface Division {
    id: number;
    name: string;
    slug: string;
    description: string;
    member_count: number;
    programs_count: number;
    logo_url?: string;
}

export interface Cabinet {
    id: number;
    name: string;
    period: string;
    description: string;
    logo_url: string;
}

export interface Post {
    id: number;
    title: string;
    slug: string;
    excerpt: string;
    cover_image: string;
    published_at: string;
    reading_time: number;
    author: string;
}

export interface Member {
    id: number;
    name: string;
    position: string;
    photo_url: string;
    instagram_url: string | null;
    gender: string;
}

export interface Program {
    id: number;
    title: string;
    slug: string;
    description: string;
    cover_image: string;
    start_date: string;
    end_date: string;
    status: string;
    status_label: string;
    status_color: string;
    members_count: number;
    pic: { id: number; name: string; role: string; photo_url: string }[];
}

export interface Settings {
    site_name?: string;
    site_description?: string;
    instagram_url?: string;
    facebook_url?: string;
    twitter_url?: string;
    linkedin_url?: string;
    youtube_url?: string;
    contact_email?: string;
    address?: string;
}

export const settings: Settings = {
    site_name: 'KMTI UMY',
    site_description: 'Organisasi mahasiswa yang berfokus pada pengembangan skill dan networking di bidang Teknologi Informasi',
    instagram_url: 'https://instagram.com/kmti.umy',
    contact_email: 'kmti.ft@umy.ac.id',
    address: 'Gedung F3 Lantai 1, Kampus Terpadu UMY, Jl. Brawijaya, Tamantirto, Kasihan, Bantul, Yogyakarta',
};

export const activeCabinet: Cabinet = {
    id: 1,
    name: 'Rangkul Karsa',
    period: '2024/2025',
    description: 'Kabinet yang berfokus pada kolaborasi dan dedikasi untuk kemajuan KMTI.',
    logo_url: '',
};

export const divisions: Division[] = [
    {
        id: 8,
        name: 'PH',
        slug: 'ph',
        description: 'Pengurus Harian — inti organisasi yang mengoordinasikan seluruh kegiatan KMTI.',
        member_count: 5,
        programs_count: 10,
    },
    {
        id: 2,
        name: 'Humas',
        slug: 'humas',
        description: 'Hubungan Masyarakat — mengelola komunikasi eksternal, media sosial, dan relasi dengan pihak luar.',
        member_count: 10,
        programs_count: 4,
    },
    {
        id: 4,
        name: 'KWU',
        slug: 'kwu',
        description: 'Kewirausahaan — mengembangkan jiwa wirausaha mahasiswa melalui program bisnis dan inkubasi startup teknologi.',
        member_count: 9,
        programs_count: 4,
    },
    {
        id: 5,
        name: 'IPTEK',
        slug: 'iptek',
        description: 'Ilmu Pengetahuan dan Teknologi — berfokus pada pengembangan keilmuan dan teknologi terkini.',
        member_count: 15,
        programs_count: 6,
    },
    {
        id: 6,
        name: 'KH',
        slug: 'kh',
        description: 'Kesejahteraan Humaniora — mengelola aspek kesejahteraan dan hubungan antar mahasiswa TI.',
        member_count: 11,
        programs_count: 4,
    },
    {
        id: 7,
        name: 'Medpro',
        slug: 'medpro',
        description: 'Media dan Produksi — bertanggung jawab atas konten visual dan dokumentasi kegiatan KMTI.',
        member_count: 14,
        programs_count: 7,
    },
    {
        id: 1,
        name: 'PSDM',
        slug: 'psdm',
        description: 'Pengembangan Sumber Daya Manusia — bertanggung jawab atas pengembangan kompetensi dan karakter anggota KMTI.',
        member_count: 12,
        programs_count: 5,
    },
    {
        id: 9,
        name: 'SBO',
        slug: 'sbo',
        description: 'Seni Budaya dan Olahraga — mewadahi minat dan bakat mahasiswa di bidang seni dan olahraga.',
        member_count: 13,
        programs_count: 5,
    },
];

export const latestPosts: Post[] = [
    {
        id: 1,
        title: 'Workshop Web Development Bersama KMTI',
        slug: 'workshop-web-development',
        excerpt: 'KMTI mengadakan workshop web development intensif selama dua hari yang diikuti oleh lebih dari 50 mahasiswa.',
        cover_image: '',
        published_at: '10 Mei 2025',
        reading_time: 3,
        author: 'Tim KMTI',
    },
    {
        id: 2,
        title: 'Pelantikan Kabinet Rangkul Karsa 2024/2025',
        slug: 'pelantikan-kabinet-rangkul-karsa',
        excerpt: 'Kabinet Rangkul Karsa resmi dilantik dalam sebuah upacara yang dihadiri oleh seluruh civitas akademika Prodi TI UMY.',
        cover_image: '',
        published_at: '1 Apr 2025',
        reading_time: 2,
        author: 'Tim KMTI',
    },
    {
        id: 3,
        title: 'Kompetisi Hackathon Tingkat Nasional',
        slug: 'kompetisi-hackathon-nasional',
        excerpt: 'Tim KMTI berhasil meraih juara 2 dalam kompetisi hackathon tingkat nasional yang diselenggarakan di Jakarta.',
        cover_image: '',
        published_at: '15 Mar 2025',
        reading_time: 4,
        author: 'Tim KMTI',
    },
];

// Per-division detail data (keyed by slug)
export const divisionDetails: Record<string, {
    division: Division & { cabinet: { id: number; name: string; period: string } };
    members: Member[];
    programs: Program[];
}> = {
    psdm: {
        division: {
            ...divisions[0],
            cabinet: { id: 1, name: 'Rangkul Karsa', period: '2024/2025' },
        },
        members: [
            { id: 1, name: 'Andi Pratama', position: 'Ketua Divisi', photo_url: '', instagram_url: 'https://instagram.com/andipratama', gender: 'male' },
            { id: 2, name: 'Siti Rahayu', position: 'Sekretaris', photo_url: '', instagram_url: null, gender: 'female' },
            { id: 3, name: 'Budi Santoso', position: 'Anggota', photo_url: '', instagram_url: null, gender: 'male' },
        ],
        programs: [
            {
                id: 1, title: 'KMTI Mentoring', slug: 'kmti-mentoring',
                description: 'Program mentoring rutin untuk pengembangan soft skill dan hard skill anggota baru KMTI.',
                cover_image: '', start_date: '1 Mar 2025', end_date: '30 Jun 2025',
                status: 'berjalan', status_label: 'Berjalan', status_color: 'green',
                members_count: 5,
                pic: [{ id: 1, name: 'Andi Pratama', role: 'Penanggung Jawab', photo_url: '' }],
            },
        ],
    },
    humas: {
        division: {
            ...divisions[1],
            cabinet: { id: 1, name: 'Rangkul Karsa', period: '2024/2025' },
        },
        members: [
            { id: 4, name: 'Dewi Lestari', position: 'Ketua Divisi', photo_url: '', instagram_url: 'https://instagram.com/dewilestari', gender: 'female' },
            { id: 5, name: 'Rizky Firmansyah', position: 'Anggota', photo_url: '', instagram_url: null, gender: 'male' },
        ],
        programs: [
            {
                id: 2, title: 'Social Media Campaign', slug: 'social-media-campaign',
                description: 'Kampanye media sosial untuk meningkatkan awareness KMTI di kalangan mahasiswa baru.',
                cover_image: '', start_date: '1 Feb 2025', end_date: '31 Mei 2025',
                status: 'berjalan', status_label: 'Berjalan', status_color: 'green',
                members_count: 4,
                pic: [{ id: 4, name: 'Dewi Lestari', role: 'Penanggung Jawab', photo_url: '' }],
            },
        ],
    },
    kwu: {
        division: {
            ...divisions[2],
            cabinet: { id: 1, name: 'Rangkul Karsa', period: '2024/2025' },
        },
        members: [
            { id: 8, name: 'Hendra Wijaya', position: 'Ketua Divisi', photo_url: '', instagram_url: null, gender: 'male' },
            { id: 9, name: 'Nadia Putri', position: 'Anggota', photo_url: '', instagram_url: 'https://instagram.com/nadiaputri', gender: 'female' },
        ],
        programs: [
            {
                id: 4, title: 'Startup Bootcamp', slug: 'startup-bootcamp',
                description: 'Bootcamp intensif untuk mahasiswa yang ingin membangun startup teknologi dari nol.',
                cover_image: '', start_date: '1 Jun 2025', end_date: '30 Jun 2025',
                status: 'rencana', status_label: 'Rencana', status_color: 'blue',
                members_count: 6,
                pic: [{ id: 8, name: 'Hendra Wijaya', role: 'Penanggung Jawab', photo_url: '' }],
            },
        ],
    },
};
