export type Locale = "id" | "en";

export interface NavItem {
  id: string;
  label: string;
  code: string;
}

export interface HighlightMetric {
  value: number;
  prefix?: string;
  suffix: string;
  padZero?: boolean;
  label: string;
  sublabel?: string;
}

export interface FocusPillar {
  code: string;
  title: string;
  description: string;
  tags: string[];
}

export type SkillRoleFilter =
  | "all"
  | "fullstack"
  | "backend"
  | "data-analytics";

export interface SkillCategory {
  id: string;
  title: string;
  code: string;
  summary?: string;
  roles: Exclude<SkillRoleFilter, "all">[];
  items: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  isCurrent: boolean;
  highlights: string[];
}

export type ProjectMockupType =
  | "warehouse"
  | "form"
  | "verification"
  | "monitoring";
export type ProjectCategory = "development" | "data-analytics";

export interface ProjectItem {
  id: string;
  category: ProjectCategory;
  title: string;
  organization: string;
  badge: string;
  isInternal: boolean;
  problem: string;
  solution: string;
  impact: string;
  tech: string[];
  mockupType: ProjectMockupType;
  demoUrl?: string;
  repoUrl?: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  gpa: string;
}

export interface CertificationImage {
  url: string;
  label?: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  category?: string;
  imageUrl?: string;
  images?: CertificationImage[];
}

export interface PortfolioContent {
  meta: {
    siteTitle: string;
    siteDescription: string;
    localeCode: string;
  };
  profile: {
    name: string;
    role: string;
    cardRole: string;
    availabilityStatus: string;
    location: string;
    email: string;
    whatsapp: string;
    whatsappText: string;
    linkedin: string;
    github: string;
    cvUrl: string;
    avatarUrl: string;
    avatarAlt: string;
    tagline: string;
    about: string;
    aboutParagraphs: string[];
  };
  navigation: NavItem[];
  ui: {
    skipToContent: string;
    heroGreeting: string;
    downloadCv: string;
    contactMe: string;
    contactEmailOption: string;
    contactWhatsappOption: string;
    viewProjects: string;
    openMenu: string;
    closeMenu: string;
    toggleTheme: string;
    availabilityLabel: string;
    sections: {
      about: {
        code: string;
        title: string;
        subtitle: string;
        pillars: FocusPillar[];
        cta: {
          primaryLabel: string;
          secondaryLabel: string;
        };
      };
      skills: {
        code: string;
        title: string;
        subtitle: string;
        roleFocusLabel: string;
        roleFocusHint: string;
        roleFocusActiveHint: string;
        filters: {
          all: string;
          fullstack: string;
          backend: string;
          dataAnalytics: string;
        };
      };
      projects: {
        code: string;
        title: string;
        subtitle: string;
        filters: {
          all: string;
          development: string;
          dataAnalytics: string;
        };
        emptyDataAnalyticsTitle: string;
        emptyDataAnalyticsText: string;
        labels: {
          problem: string;
          solution: string;
          impact: string;
          demo: string;
          repo: string;
          internalNote: string;
        };
      };
      experience: { code: string; title: string; subtitle: string };
      education: {
        code: string;
        title: string;
        subtitle: string;
        degreeHeading: string;
        certHeading: string;
      };
      contact: {
        code: string;
        title: string;
        subtitle: string;
        directEmailLabel: string;
        linkedinLabel: string;
        githubLabel: string;
        locationLabel: string;
        form: {
          nameLabel: string;
          namePlaceholder: string;
          emailLabel: string;
          emailPlaceholder: string;
          subjectLabel: string;
          subjectPlaceholder: string;
          messageLabel: string;
          messagePlaceholder: string;
          submit: string;
          submitting: string;
          successMessage: string;
          errorFallback: string;
        };
      };
    };
    footer: {
      builtWith: string;
      backToTop: string;
    };
  };
  highlights: HighlightMetric[];
  skills: SkillCategory[];
  projects: ProjectItem[];
  experiences: ExperienceItem[];
  education: EducationItem;
  certifications: CertificationItem[];
}

export const portfolioByLocale: Record<Locale, PortfolioContent> = {
  id: {
    meta: {
      siteTitle: "Ilham Khoir — Fullstack Web, Backend & Database, Data Analytics",
      siteDescription:
        "Portofolio Ilham Khoir di Jakarta. Membangun aplikasi web Laravel & Next.js, mengelola server Debian, serta mengolah data dengan SQL dan Power BI.",
      localeCode: "id_ID",
    },
    profile: {
      name: "Ilham Khoir",
      role: "Fullstack Web, Backend & Database, Data Analytics",
      cardRole: "Fullstack · Backend · Data",
      availabilityStatus: "Terbuka untuk Peluang",
      location: "Jakarta, Indonesia",
      email: "ilhamkhoir60@gmail.com",
      whatsapp: "6282169441633",
      whatsappText:
        "Halo Ilham, saya melihat portofolio Anda dan tertarik untuk berdiskusi.",
      linkedin: "https://www.linkedin.com/in/ilhamkhoir/",
      github: "https://github.com/ilhamkhoir263",
      cvUrl: "/cv-ilham-khoir.pdf",
      avatarUrl: "/images/profile-placeholder.svg",
      avatarAlt: "Ilham Khoir — Fullstack Web, Backend & Database, Data Analytics",
      tagline:
        "Saya membangun sistem operasional yang andal, lalu mengolah datanya menjadi keputusan bisnis.",
      about:
        "Saya membangun sistem digital untuk menggantikan alur kerja dan dokumen manual, mulai dari instansi pemerintah hingga operasional gudang logistik. Saya terbiasa menangani pengembangan dari ujung ke ujung—antarmuka, logika backend, struktur database, hingga memastikan sistem berjalan stabil di lingkungan server produksi. Dengan fondasi S1 Sistem Informasi, saya juga aktif memperluas kapabilitas di bidang pengolahan data serta visualisasi menggunakan SQL, Power BI, dan Tableau agar data operasional dapat langsung mendukung pengambilan keputusan.",
      aboutParagraphs: [
        "Saya membangun sistem digital untuk menggantikan alur kerja dan dokumen manual, mulai dari instansi pemerintah hingga operasional gudang logistik. Saya terbiasa menangani pengembangan dari ujung ke ujung—antarmuka, logika backend, struktur database, hingga memastikan sistem berjalan stabil di lingkungan server produksi.",
        "Dengan fondasi S1 Sistem Informasi, saya memandang aplikasi bukan sekadar kode yang selesai dibangun, melainkan sumber data yang terstruktur dan bernilai. Saat ini saya aktif memperluas kapabilitas di bidang pengolahan data serta visualisasi menggunakan SQL, Power BI, dan Tableau agar data operasional dapat langsung mendukung pengambilan keputusan.",
      ],
    },
    navigation: [
      { id: "about", label: "Tentang", code: "01" },
      { id: "skills", label: "Tech Stack", code: "02" },
      { id: "projects", label: "Proyek", code: "03" },
      { id: "experience", label: "Pengalaman", code: "04" },
      { id: "education", label: "Pendidikan", code: "05" },
      { id: "contact", label: "Kontak", code: "06" },
    ],
    ui: {
      skipToContent: "Lewati ke konten utama",
      heroGreeting: "Halo, saya",
      downloadCv: "Unduh CV",
      contactMe: "Hubungi Saya",
      contactEmailOption: "Kirim lewat Gmail",
      contactWhatsappOption: "Chat via WhatsApp",
      viewProjects: "Lihat Studi Kasus",
      openMenu: "Buka menu navigasi",
      closeMenu: "Tutup menu navigasi",
      toggleTheme: "Ubah tema tampilan",
      availabilityLabel: "Jakarta, Indonesia",
      sections: {
        about: {
          code: "01 / TENTANG SAYA",
          title: "Membangun Sistem yang Menggantikan Proses Manual",
          subtitle:
            "Lulusan S1 Sistem Informasi yang membangun aplikasi web end-to-end, merancang arsitektur database, dan mengolah data operasional menjadi dasar keputusan.",
          pillars: [
            {
              code: "01",
              title: "Fullstack Web",
              description:
                "Membangun aplikasi web end-to-end yang responsif, terstruktur, dan siap dipakai di alur kerja nyata.",
              tags: ["Web Apps", "UI/UX Flow", "End-to-End"],
            },
            {
              code: "02",
              title: "Backend & Database",
              description:
                "Merancang struktur database relasional, logika bisnis, integrasi API, serta kesiapan sistem di server produksi.",
              tags: ["Database", "REST API", "Server Ready"],
            },
            {
              code: "03",
              title: "Data Analytics",
              description:
                "Mengolah data operasional dan membangun visualisasi interaktif agar sistem langsung mendukung keputusan.",
              tags: ["SQL", "Power BI", "Tableau"],
            },
          ],
          cta: {
            primaryLabel: "Lihat Proyek",
            secondaryLabel: "Hubungi Saya",
          },
        },
        skills: {
          code: "02 / TECH STACK",
          title: "Perangkat Kerja & Teknologi",
          subtitle:
            "Bahasa pemrograman, basis data, alat visualisasi data, dan sistem operasi yang saya gunakan sehari-hari.",
          roleFocusLabel: "Sorot Fokus Peran",
          roleFocusHint:
            "Pilih peran untuk menyorot kategori teknologi yang paling relevan.",
          roleFocusActiveHint:
            "Menyoroti {count} kategori utama yang paling relevan dengan peran ini.",
          filters: {
            all: "Semua",
            fullstack: "Fullstack",
            backend: "Backend",
            dataAnalytics: "Data Analytics",
          },
        },
        projects: {
          code: "03 / PROYEK PILIHAN",
          title: "Studi Kasus & Proyek Pilihan",
          subtitle:
            "Aplikasi web yang sudah berjalan di lapangan, beserta ruang khusus untuk proyek analisis data saya.",
          filters: {
            all: "Semua",
            development: "Development",
            dataAnalytics: "Data Analytics",
          },
          emptyDataAnalyticsTitle: "Portofolio Data Analytics Sedang Disusun",
          emptyDataAnalyticsText:
            "Studi kasus Data Analytics sedang saya susun. Saat ini saya sedang mengolah dataset dengan SQL, Power BI, dan Tableau untuk segera ditampilkan di sini.",
          labels: {
            problem: "Masalah",
            solution: "Solusi",
            impact: "Dampak",
            demo: "Live Demo",
            repo: "Repository",
            internalNote:
              "Akses publik dibatasi (sistem internal instansi/perusahaan)",
          },
        },
        experience: {
          code: "04 / PENGALAMAN",
          title: "Pengalaman Kerja",
          subtitle:
            "Peran saya dalam membangun aplikasi web dan menjaga keandalan infrastruktur IT.",
        },
        education: {
          code: "05 / PENDIDIKAN & SERTIFIKASI",
          title: "Pendidikan & Sertifikasi",
          subtitle:
            "Fondasi akademik Sistem Informasi yang saya lengkapi dengan sertifikasi web, basis data, dan analisis data.",
          degreeHeading: "Pendidikan Formal",
          certHeading: "Sertifikasi Kompetensi",
        },
        contact: {
          code: "06 / KONTAK",
          title: "Mari Terhubung",
          subtitle:
            "Punya kebutuhan pembuatan aplikasi web, pengelolaan sistem, atau diskusi seputar data? Silakan hubungi saya.",
          directEmailLabel: "Email Langsung",
          linkedinLabel: "LinkedIn",
          githubLabel: "GitHub",
          locationLabel: "Lokasi",
          form: {
            nameLabel: "Nama Lengkap",
            namePlaceholder: "Nama Anda",
            emailLabel: "Alamat Email",
            emailPlaceholder: "nama@perusahaan.com",
            subjectLabel: "Subjek",
            subjectPlaceholder: "Diskusi proyek / peluang kerja",
            messageLabel: "Pesan",
            messagePlaceholder:
              "Ceritakan kebutuhan sistem web, proyek data, atau posisi yang ingin Anda diskusikan...",
            submit: "Kirim Pesan",
            submitting: "Mengirim...",
            successMessage:
              "Pesan berhasil dikirim. Terima kasih telah menghubungi saya, saya akan membalas secepatnya.",
            errorFallback:
              "Gagal mengirim pesan. Silakan coba lagi atau hubungi langsung lewat Gmail.",
          },
        },
      },
      footer: {
        builtWith: "",
        backToTop: "Kembali ke atas",
      },
    },
    highlights: [
      {
        value: 80,
        prefix: "~",
        suffix: "%",
        label: "Efisiensi waktu proses",
        sublabel: "Digitalisasi alur kerja manual",
      },
      {
        value: 2,
        suffix: "",
        padZero: true,
        label: "Gudang terintegrasi",
        sublabel: "Operasional dalam satu sistem",
      },
      {
        value: 3,
        suffix: "+",
        padZero: true,
        label: "Instansi & perusahaan",
        sublabel: "Sektor publik & logistik",
      },
    ],
    skills: [
      {
        id: "backend",
        title: "Backend",
        code: "SYS.BE",
        summary: "Logika bisnis, integrasi API, dan arsitektur server aplikasi.",
        roles: ["fullstack", "backend"],
        items: ["PHP", "Laravel", "CodeIgniter 4", "Bun", "Hono", "REST API", "CRUD"],
      },
      {
        id: "frontend",
        title: "Frontend",
        code: "SYS.FE",
        summary: "Antarmuka web responsif, modular, dan mudah digunakan.",
        roles: ["fullstack"],
        items: ["JavaScript", "TypeScript", "React", "Next.js"],
      },
      {
        id: "database",
        title: "Database & ORM",
        code: "SYS.DB",
        summary: "Perancangan skema relasional, query, dan integritas data.",
        roles: ["fullstack", "backend", "data-analytics"],
        items: [
          "PostgreSQL",
          "MySQL",
          "SQL Server",
          "Prisma ORM",
          "Database Design",
        ],
      },
      {
        id: "data-analytics",
        title: "Data & Analytics",
        code: "SYS.DATA",
        summary: "Pengolahan data operasional dan visualisasi dashboard interaktif.",
        roles: ["data-analytics"],
        items: ["SQL", "Power BI", "Tableau", "Microsoft Excel"],
      },
      {
        id: "infrastructure",
        title: "Infrastruktur & Sistem",
        code: "SYS.OPS",
        summary: "Administrasi server produksi, jaringan, dan kesiapan operasional.",
        roles: ["fullstack", "backend"],
        items: [
          "Linux (Debian)",
          "System Administration",
          "Networking",
          "Hardware Troubleshooting",
        ],
      },
      {
        id: "tools",
        title: "Tools",
        code: "SYS.TOOL",
        summary: "Alat pengembangan harian, version control, dan dokumentasi.",
        roles: ["fullstack", "backend", "data-analytics"],
        items: ["Git", "VS Code", "Microsoft Office"],
      },
    ],
    projects: [
      {
        id: "sistem-delta-dmx",
        category: "development",
        title: "Sistem Delta",
        organization: "DMX Logistics",
        badge: "Sistem internal",
        isInternal: true,
        problem:
          "Rekapitulasi mutasi, rental, usia palet, serta klaim pallet loss untuk klien Delta sebelumnya bergantung pada pencatatan manual yang rawan selisih dan memperlambat penagihan.",
        solution:
          "Membangun sistem internal khusus klien Delta dengan fitur rekap mutasi & rental palet, pelacakan usia palet, rekap klaim, serta otomatisasi pembuatan invoice rental dan pallet loss.",
        impact:
          "Mempercepat rekonsiliasi data palet secara terpusat dan memastikan penerbitan invoice rental maupun klaim pallet loss lebih akurat dan cepat.",
        tech: ["Laravel", "MySQL"],
        mockupType: "warehouse",
        demoUrl: "",
        repoUrl: "",
      },
      {
        id: "digital-form-dmx",
        category: "development",
        title: "Sistem Digital Form",
        organization: "DMX Logistics",
        badge: "Sistem internal",
        isInternal: true,
        problem:
          "Alur dokumen lintas divisi—SPK gudang & transport, surat jalan, QC palet, BAST, pengecekan kerusakan, hingga kasbon—sebelumnya masih berbasis formulir kertas manual yang terpisah.",
        solution:
          "Mengembangkan platform formulir digital terpusat untuk seluruh dokumen operasional tersebut, dilengkapi fitur unggah tanda terima customer dan bukti transfer finance.",
        impact:
          "Mendigitalisasi alur operasional 2 gudang dan lintas divisi dalam satu sistem terpusat dengan waktu proses turun hingga ~80%.",
        tech: [
          "React",
          "TypeScript",
          "Vite",
          "IBM Carbon",
          "Bun",
          "Hono",
          "PostgreSQL",
          "Prisma ORM",
        ],
        mockupType: "form",
        demoUrl: "",
        repoUrl: "",
      },
      {
        id: "e-ujikom-pkp",
        category: "development",
        title: "E-Ujikom",
        organization: "Kementerian PKP",
        badge: "Sistem internal",
        isInternal: true,
        problem:
          "Proses perpindahan dan kenaikan jenjang jabatan fungsional membutuhkan validasi dokumen uji kompetensi serta pengelolaan data kepegawaian yang terstruktur.",
        solution:
          "Merancang dan mengembangkan aplikasi web E-Ujikom dengan modul verifikasi dokumen digital dan basis data kepegawaian terintegrasi.",
        impact:
          "Mendukung proses uji kompetensi jabatan fungsional melalui verifikasi dokumen digital dan pengelolaan data kepegawaian yang terpusat.",
        tech: ["PHP", "MySQL"],
        mockupType: "verification",
        demoUrl: "",
        repoUrl: "",
      },
      {
        id: "monitoring-dp3a-padang",
        category: "development",
        title: "Sistem Input & Rekap Kasus DP3A",
        organization: "Dinas Perlindungan Perempuan dan Anak Kota Padang",
        badge: "Sistem internal",
        isInternal: true,
        problem:
          "Pencatatan data kasus di instansi membutuhkan format input yang rapi dan terstruktur agar data tidak tercecer serta mudah ditelusuri kembali.",
        solution:
          "Membangun sistem input dan pencatatan data kasus berbasis web menggunakan CodeIgniter 4 dan MySQL dengan formulir terstandar.",
        impact:
          "Memudahkan petugas menginput, menyimpan, dan merekap data kasus secara terpusat dalam basis data yang terstruktur.",
        tech: ["CodeIgniter 4", "MySQL"],
        mockupType: "monitoring",
        demoUrl: "",
        repoUrl: "",
      },
    ],
    experiences: [
      {
        id: "dmx-logistics",
        role: "Junior Developer",
        organization: "PT Demak Indah Kencana (DMX Logistics)",
        period: "Juli 2026 - November 2026 (Project-Based)",
        isCurrent: false,
        highlights: [
          "Membangun Sistem Delta (Laravel, MySQL) untuk rekapitulasi mutasi & rental palet, pelacakan usia palet, rekap klaim, serta otomatisasi invoice.",
          "Mengembangkan Sistem Digital Form (React, TypeScript, Vite, IBM Carbon, Bun, Hono, PostgreSQL, Prisma ORM) untuk mendigitalisasi alur dokumen operasional 2 gudang dan lintas divisi.",
          "Menangani troubleshooting hardware dan dukungan teknis perangkat kerja untuk menjaga kelancaran operasional harian.",
        ],
      },
      {
        id: "dp3a-padang",
        role: "Freelance Web Developer",
        organization: "Dinas Perlindungan Perempuan dan Anak Kota Padang",
        period: "Mei 2026 - Juni 2026",
        isCurrent: false,
        highlights: [
          "Membangun sistem web input dan rekapitulasi data kasus menggunakan CodeIgniter 4 dan MySQL untuk pencatatan data instansi yang terstruktur.",
        ],
      },
      {
        id: "kementerian-pkp",
        role: "Asisten Sistem Informasi Pembinaan Jabatan Fungsional",
        organization: "Kementerian Perumahan dan Kawasan Permukiman",
        period: "November 2025 - Mei 2026",
        isCurrent: false,
        highlights: [
          "Merancang dan mengembangkan aplikasi web E-Ujikom (PHP, MySQL) untuk proses perpindahan dan kenaikan jenjang jabatan fungsional.",
          "Membangun modul verifikasi digital untuk validasi dokumen uji kompetensi.",
          "Menyusun dan mengelola basis data kepegawaian sebagai dasar sistem pembinaan jabatan fungsional.",
        ],
      },
    ],
    education: {
      institution: 'Universitas Putra Indonesia "YPTK" Padang',
      degree: "S.Kom Sistem Informasi",
      period: "2021-2025",
      gpa: "IPK 3.32/4.00",
    },
    certifications: [
      {
        name: "Sertifikasi Kompetensi Asisten Pengembang Web",
        issuer: "BNSP",
        category: "Kompetensi Nasional",
        images: [
          {
            url: "/images/certificates/bnsp-asisten-pengembang-web-depan.jpg",
            label: "Halaman Depan",
          },
          {
            url: "/images/certificates/bnsp-asisten-pengembang-web-belakang.jpg",
            label: "Unit Kompetensi",
          },
        ],
      },
      {
        name: "Huawei HCCDA-GaussDB",
        issuer: "Huawei",
        category: "Database & Cloud",
        imageUrl: "/images/certificates/huawei-hccda-gaussdb.jpg",
      },
      {
        name: "Design Thinking",
        issuer: "GNIK & Kemnaker",
        category: "Product & Method",
        imageUrl: "/images/certificates/gnik-design-thinking.jpg",
      },
      {
        name: "Digital Literacy",
        issuer: "GNIK & Kemnaker",
        category: "Kompetensi Digital",
        imageUrl: "/images/certificates/gnik-digital-literacy.jpg",
      },
      {
        name: "Intro to Data Analytics",
        issuer: "RevoU",
        category: "Data Analytics",
        imageUrl: "/images/certificates/revou-data-analytics.jpg",
      },
    ],
  },

  en: {
    meta: {
      siteTitle: "Ilham Khoir — Fullstack Web, Backend & Database, Data Analytics",
      siteDescription:
        "Portfolio of Ilham Khoir based in Jakarta. Building Laravel & Next.js web applications, administering Debian servers, and analyzing data with SQL and Power BI.",
      localeCode: "en_US",
    },
    profile: {
      name: "Ilham Khoir",
      role: "Fullstack Web, Backend & Database, Data Analytics",
      cardRole: "Fullstack · Backend · Data",
      availabilityStatus: "Open to Opportunities",
      location: "Jakarta, Indonesia",
      email: "ilhamkhoir60@gmail.com",
      whatsapp: "6282169441633",
      whatsappText:
        "Hi Ilham, I came across your portfolio and would like to connect.",
      linkedin: "https://www.linkedin.com/in/ilhamkhoir/",
      github: "https://github.com/ilhamkhoir263",
      cvUrl: "/cv-ilham-khoir.pdf",
      avatarUrl: "/images/profile-placeholder.svg",
      avatarAlt: "Ilham Khoir — Fullstack Web, Backend & Database, Data Analytics",
      tagline:
        "I build reliable operational systems, then turn their data into actionable business decisions.",
      about:
        "I build digital systems that replace manual workflows and paperwork, ranging from government agencies to logistics warehouse operations. I handle development end to end—interfaces, backend business logic, database design, and keeping systems stable in production server environments. Grounded in a Bachelor's degree in Information Systems, I am also expanding my capabilities in data processing and visualization with SQL, Power BI, and Tableau so operational data directly supports decision-making.",
      aboutParagraphs: [
        "I build digital systems that replace manual workflows and paperwork, ranging from government agencies to logistics warehouse operations. I handle development end to end—interfaces, backend business logic, database design, and keeping systems stable in production server environments.",
        "With a Bachelor's degree in Information Systems, I see software not merely as finished code, but as a structured source of high-value data. I am currently expanding my capabilities in data processing and visualization using SQL, Power BI, and Tableau so operational data directly supports business decisions.",
      ],
    },
    navigation: [
      { id: "about", label: "About", code: "01" },
      { id: "skills", label: "Tech Stack", code: "02" },
      { id: "projects", label: "Projects", code: "03" },
      { id: "experience", label: "Experience", code: "04" },
      { id: "education", label: "Education", code: "05" },
      { id: "contact", label: "Contact", code: "06" },
    ],
    ui: {
      skipToContent: "Skip to main content",
      heroGreeting: "Hello, I'm",
      downloadCv: "Download CV",
      contactMe: "Contact Me",
      contactEmailOption: "Send via Gmail",
      contactWhatsappOption: "Chat via WhatsApp",
      viewProjects: "View Case Studies",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
      toggleTheme: "Toggle color theme",
      availabilityLabel: "Jakarta, Indonesia",
      sections: {
        about: {
          code: "01 / ABOUT ME",
          title: "Building Systems That Replace Manual Processes",
          subtitle:
            "Information Systems graduate building end-to-end web applications, designing relational databases, and transforming operational data into decision-ready insights.",
          pillars: [
            {
              code: "01",
              title: "Fullstack Web",
              description:
                "Building responsive, well-structured end-to-end web applications ready for real operational workflows.",
              tags: ["Web Apps", "UI/UX Flow", "End-to-End"],
            },
            {
              code: "02",
              title: "Backend & Database",
              description:
                "Designing relational database schemas, business logic, API integrations, and production server readiness.",
              tags: ["Database", "REST API", "Server Ready"],
            },
            {
              code: "03",
              title: "Data Analytics",
              description:
                "Processing operational datasets and building interactive visualizations so systems directly inform decisions.",
              tags: ["SQL", "Power BI", "Tableau"],
            },
          ],
          cta: {
            primaryLabel: "View Projects",
            secondaryLabel: "Contact Me",
          },
        },
        skills: {
          code: "02 / TECH STACK",
          title: "Tools & Technologies",
          subtitle:
            "Programming languages, databases, data visualization tools, and operating systems I work with daily.",
          roleFocusLabel: "Highlight Role Focus",
          roleFocusHint:
            "Select a role to highlight the most relevant technology categories.",
          roleFocusActiveHint:
            "Highlighting {count} key categories most relevant to this role.",
          filters: {
            all: "All",
            fullstack: "Fullstack",
            backend: "Backend",
            dataAnalytics: "Data Analytics",
          },
        },
        projects: {
          code: "03 / SELECTED PROJECTS",
          title: "Case Studies & Selected Work",
          subtitle:
            "Production web applications deployed in the field, along with a dedicated space for my data analytics work.",
          filters: {
            all: "All",
            development: "Development",
            dataAnalytics: "Data Analytics",
          },
          emptyDataAnalyticsTitle: "Data Analytics Portfolio in Progress",
          emptyDataAnalyticsText:
            "My Data Analytics case studies are currently being prepared. I am working on datasets using SQL, Power BI, and Tableau to publish here soon.",
          labels: {
            problem: "Problem",
            solution: "Solution",
            impact: "Impact",
            demo: "Live Demo",
            repo: "Repository",
            internalNote:
              "Public access restricted (internal corporate/government system)",
          },
        },
        experience: {
          code: "04 / EXPERIENCE",
          title: "Work Experience",
          subtitle:
            "My roles in building web applications and maintaining reliable IT infrastructure.",
        },
        education: {
          code: "05 / EDUCATION & CERTIFICATIONS",
          title: "Education & Certifications",
          subtitle:
            "An academic foundation in Information Systems complemented by certifications in web development, databases, and data analytics.",
          degreeHeading: "Formal Education",
          certHeading: "Competency Certifications",
        },
        contact: {
          code: "06 / CONTACT",
          title: "Let's Connect",
          subtitle:
            "Looking to build a web application, streamline operational systems, or discuss a data role? Feel free to reach out.",
          directEmailLabel: "Direct Email",
          linkedinLabel: "LinkedIn",
          githubLabel: "GitHub",
          locationLabel: "Location",
          form: {
            nameLabel: "Full Name",
            namePlaceholder: "Your name",
            emailLabel: "Email Address",
            emailPlaceholder: "name@company.com",
            subjectLabel: "Subject",
            subjectPlaceholder: "Project discussion / job opportunity",
            messageLabel: "Message",
            messagePlaceholder:
              "Tell me about your web system needs, data project, or role you'd like to discuss...",
            submit: "Send Message",
            submitting: "Sending...",
            successMessage:
              "Message sent successfully. Thank you for reaching out—I'll reply as soon as possible.",
            errorFallback:
              "Failed to send message. Please try again or reach out directly via Gmail.",
          },
        },
      },
      footer: {
        builtWith: "",
        backToTop: "Back to top",
      },
    },
    highlights: [
      {
        value: 80,
        prefix: "~",
        suffix: "%",
        label: "Process time reduction",
        sublabel: "Digitizing manual workflows",
      },
      {
        value: 2,
        suffix: "",
        padZero: true,
        label: "Integrated warehouses",
        sublabel: "Unified operational system",
      },
      {
        value: 3,
        suffix: "+",
        padZero: true,
        label: "Agencies & companies",
        sublabel: "Public sector & logistics",
      },
    ],
    skills: [
      {
        id: "backend",
        title: "Backend",
        code: "SYS.BE",
        summary: "Business logic, API integration, and application server architecture.",
        roles: ["fullstack", "backend"],
        items: ["PHP", "Laravel", "CodeIgniter 4", "Bun", "Hono", "REST API", "CRUD"],
      },
      {
        id: "frontend",
        title: "Frontend",
        code: "SYS.FE",
        summary: "Responsive, modular, and intuitive web interfaces.",
        roles: ["fullstack"],
        items: ["JavaScript", "TypeScript", "React", "Next.js"],
      },
      {
        id: "database",
        title: "Database & ORM",
        code: "SYS.DB",
        summary: "Relational schema design, querying, and data integrity.",
        roles: ["fullstack", "backend", "data-analytics"],
        items: [
          "PostgreSQL",
          "MySQL",
          "SQL Server",
          "Prisma ORM",
          "Database Design",
        ],
      },
      {
        id: "data-analytics",
        title: "Data & Analytics",
        code: "SYS.DATA",
        summary: "Operational data processing and interactive dashboard visualization.",
        roles: ["data-analytics"],
        items: ["SQL", "Power BI", "Tableau", "Microsoft Excel"],
      },
      {
        id: "infrastructure",
        title: "Infrastructure & Systems",
        code: "SYS.OPS",
        summary: "Production server administration, networking, and operational readiness.",
        roles: ["fullstack", "backend"],
        items: [
          "Linux (Debian)",
          "System Administration",
          "Networking",
          "Hardware Troubleshooting",
        ],
      },
      {
        id: "tools",
        title: "Tools",
        code: "SYS.TOOL",
        summary: "Daily development tools, version control, and documentation.",
        roles: ["fullstack", "backend", "data-analytics"],
        items: ["Git", "VS Code", "Microsoft Office"],
      },
    ],
    projects: [
      {
        id: "sistem-delta-dmx",
        category: "development",
        title: "Sistem Delta",
        organization: "DMX Logistics",
        badge: "Internal system",
        isInternal: true,
        problem:
          "Pallet movement recaps, rentals, pallet aging, and pallet-loss claims for client Delta previously relied on manual logs that were error-prone and slowed down billing.",
        solution:
          "Built a dedicated internal system for client Delta featuring pallet movement & rental tracking, pallet age monitoring, claim summaries, and automated invoicing for rentals and pallet loss.",
        impact:
          "Accelerated centralized pallet reconciliation and ensured faster, more accurate billing for rentals and pallet-loss claims.",
        tech: ["Laravel", "MySQL"],
        mockupType: "warehouse",
        demoUrl: "",
        repoUrl: "",
      },
      {
        id: "digital-form-dmx",
        category: "development",
        title: "Digital Form System",
        organization: "DMX Logistics",
        badge: "Internal system",
        isInternal: true,
        problem:
          "Cross-division paperwork—warehouse & transport work orders (SPK), delivery notes, pallet QC, handover reports (BAST), damage checks, and cash advances—relied on disconnected paper forms.",
        solution:
          "Developed a centralized digital form platform covering all operational documents, complete with customer receipt uploads and finance transfer proof attachments.",
        impact:
          "Digitized cross-division operations across 2 warehouses in a single platform, reducing processing time by up to ~80%.",
        tech: [
          "React",
          "TypeScript",
          "Vite",
          "IBM Carbon",
          "Bun",
          "Hono",
          "PostgreSQL",
          "Prisma ORM",
        ],
        mockupType: "form",
        demoUrl: "",
        repoUrl: "",
      },
      {
        id: "e-ujikom-pkp",
        category: "development",
        title: "E-Ujikom",
        organization: "Ministry of Housing and Settlement Areas (Kementerian PKP)",
        badge: "Internal system",
        isInternal: true,
        problem:
          "Functional position transfers and promotions required structured competency exam document validation and centralized personnel records.",
        solution:
          "Designed and built the E-Ujikom web application featuring a digital document verification module and an integrated employee database.",
        impact:
          "Supported functional position competency assessments through digital document verification and centralized personnel data management.",
        tech: ["PHP", "MySQL"],
        mockupType: "verification",
        demoUrl: "",
        repoUrl: "",
      },
      {
        id: "monitoring-dp3a-padang",
        category: "development",
        title: "DP3A Case Input & Recap System",
        organization: "Women & Child Protection Agency (DP3A) of Padang City",
        badge: "Internal system",
        isInternal: true,
        problem:
          "Case recording at the agency needed a consistent, structured input format so records would not be scattered and could be easily traced.",
        solution:
          "Built a web-based case input and recording system using CodeIgniter 4 and MySQL with standardized data entry forms.",
        impact:
          "Enabled staff to enter, store, and summarize case data centrally within a structured relational database.",
        tech: ["CodeIgniter 4", "MySQL"],
        mockupType: "monitoring",
        demoUrl: "",
        repoUrl: "",
      },
    ],
    experiences: [
      {
        id: "dmx-logistics",
        role: "Junior Developer",
        organization: "PT Demak Indah Kencana (DMX Logistics)",
        period: "July 2026 - November 2026 (Project-Based)",
        isCurrent: false,
        highlights: [
          "Built Sistem Delta (Laravel, MySQL) for pallet movement & rental recaps, pallet aging tracking, claim summaries, and automated invoicing.",
          "Developed the Digital Form System (React, TypeScript, Vite, IBM Carbon, Bun, Hono, PostgreSQL, Prisma ORM) to digitize cross-division operational documents across 2 warehouses.",
          "Handled hardware troubleshooting and workstation technical support to keep daily operations running smoothly.",
        ],
      },
      {
        id: "dp3a-padang",
        role: "Freelance Web Developer",
        organization: "Women & Child Protection Agency (DP3A) of Padang City",
        period: "May 2026 - June 2026",
        isCurrent: false,
        highlights: [
          "Built a web-based case input and recap system using CodeIgniter 4 and MySQL for structured agency record-keeping.",
        ],
      },
      {
        id: "kementerian-pkp",
        role: "Information Systems Assistant (Functional Position Development)",
        organization: "Ministry of Housing and Settlement Areas (Kementerian PKP)",
        period: "November 2025 - May 2026",
        isCurrent: false,
        highlights: [
          "Designed and developed the E-Ujikom web application (PHP, MySQL) for functional position transfer and promotion workflows.",
          "Built a digital verification module to validate competency examination documents.",
          "Structured and managed the employee database powering the functional position development system.",
        ],
      },
    ],
    education: {
      institution: 'Universitas Putra Indonesia "YPTK" Padang',
      degree: "S.Kom in Information Systems ",
      period: "2021-2025",
      gpa: "GPA 3.32/4.00",
    },
    certifications: [
      {
        name: "Competency Certification — Junior Web Developer Assistant",
        issuer: "BNSP",
        category: "National Competency",
        images: [
          {
            url: "/images/certificates/bnsp-asisten-pengembang-web-depan.jpg",
            label: "Front Page",
          },
          {
            url: "/images/certificates/bnsp-asisten-pengembang-web-belakang.jpg",
            label: "Competency Units",
          },
        ],
      },
      {
        name: "Huawei HCCDA-GaussDB",
        issuer: "Huawei",
        category: "Database & Cloud",
        imageUrl: "/images/certificates/huawei-hccda-gaussdb.jpg",
      },
      {
        name: "Design Thinking",
        issuer: "GNIK & Kemnaker",
        category: "Product & Method",
        imageUrl: "/images/certificates/gnik-design-thinking.jpg",
      },
      {
        name: "Digital Literacy",
        issuer: "GNIK & Kemnaker",
        category: "Digital Competency",
        imageUrl: "/images/certificates/gnik-digital-literacy.jpg",
      },
      {
        name: "Intro to Data Analytics",
        issuer: "RevoU",
        category: "Data Analytics",
        imageUrl: "/images/certificates/revou-data-analytics.jpg",
      },
    ],
  },
};

export function getPortfolioData(locale: Locale = "id"): PortfolioContent {
  return portfolioByLocale[locale];
}

export function isValidExternalUrl(url?: string): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed || trimmed.startsWith("[")) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function buildWhatsappUrl(phone: string, text?: string): string {
  const digitsOnly = phone.replace(/\D/g, "");
  const normalized = digitsOnly.startsWith("0")
    ? `62${digitsOnly.slice(1)}`
    : digitsOnly;
  const baseUrl = `https://wa.me/${normalized}`;
  if (!text) return baseUrl;
  return `${baseUrl}?text=${encodeURIComponent(text)}`;
}

export function buildGmailComposeUrl(
  email: string,
  subject?: string,
  body?: string
): string {
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: email,
  });

  if (subject) params.set("su", subject);
  if (body) params.set("body", body);

  return `https://mail.google.com/mail/?${params.toString()}`;
}