import type { Locale } from "@/i18n/config";

type Localized<T> = Record<Locale, T>;

export type ProjectImage = {
  src: string;
  width: number;
  height: number;
  alt: Localized<string>;
  orientation: "landscape" | "portrait";
};

export type Project = {
  slug: string;
  title: string;
  period: Localized<string>;
  role: Localized<string>;
  summary: Localized<string>;
  description: Localized<string>;
  highlights: Localized<string[]>;
  stack: string[];
  accent: "cobalt" | "coral" | "lime";
  featured: boolean;
  image?: ProjectImage;
  liveUrl?: string;
  repositoryUrl?: string;
  availability?: Localized<string>;
};

export type ResolvedProject = {
  slug: string;
  title: string;
  period: string;
  role: string;
  summary: string;
  description: string;
  highlights: string[];
  stack: string[];
  accent: Project["accent"];
  featured: boolean;
  image?: {
    src: string;
    width: number;
    height: number;
    alt: string;
    orientation: ProjectImage["orientation"];
  };
  liveUrl?: string;
  repositoryUrl?: string;
  availability?: string;
};

export const projects: Project[] = [
  {
    slug: "transum-app",
    title: "Transum App",
    period: { en: "2023 – now", id: "2023 – sekarang" },
    role: { en: "Solo project", id: "Proyek solo" },
    summary: {
      en: "A public transport map for Jakarta and Bandung, with live Transjakarta bus positions.",
      id: "Peta transportasi umum Jakarta dan Bandung, dengan posisi bus Transjakarta secara live.",
    },
    description: {
      en: "Transum puts routes and stops from several operators on one map: Transjakarta, KRL, MRT, LRT, and Bandung city transport. You can search for a route or a stop, plan a trip, and watch Transjakarta buses move.",
      id: "Transum menampilkan rute dan halte dari beberapa operator di satu peta: Transjakarta, KRL, MRT, LRT, dan angkutan kota Bandung. Kamu bisa mencari rute atau halte, merencanakan perjalanan, dan melihat bus Transjakarta bergerak.",
    },
    highlights: {
      en: [
        "One server connection to the live feed serves all viewers. It starts when someone opens the live map and stops when nobody is watching.",
        "Each bus glides for as long as the gap between its own GPS updates, so markers keep moving instead of jumping.",
        "A marker follows the road only when the route shape clearly explains the movement. If not, it moves in a straight line, because a wrong road is worse than a cut corner.",
      ],
      id: [
        "Satu koneksi server ke data live melayani semua pengguna. Koneksinya mulai saat ada yang membuka peta live dan berhenti saat tidak ada yang melihat.",
        "Setiap bus bergerak selama jeda antar-update GPS-nya sendiri, jadi penandanya terus berjalan dan tidak melompat.",
        "Penanda mengikuti jalan hanya kalau bentuk rutenya jelas cocok dengan pergerakannya. Kalau tidak, penanda bergerak lurus, karena salah jalan lebih buruk daripada memotong tikungan.",
      ],
    },
    stack: ["Next.js", "TypeScript", "MapLibre", "MQTT", "Supabase"],
    accent: "cobalt",
    featured: true,
    image: {
      src: "/projects/transum-app.webp",
      width: 1600,
      height: 828,
      alt: {
        en: "Transum App showing about 2,800 live Transjakarta vehicles on a map of Greater Jakarta",
        id: "Transum App menampilkan sekitar 2.800 armada Transjakarta secara live di peta Jabodetabek",
      },
      orientation: "landscape",
    },
    liveUrl: "https://transum-app.vercel.app",
  },
  {
    slug: "daily-questions",
    title: "Daily Questions",
    period: { en: "2026", id: "2026" },
    role: { en: "Solo project", id: "Proyek solo" },
    summary: {
      en: "One question a day for a small group. You see the other answers only after you write yours.",
      id: "Satu pertanyaan sehari untuk kelompok kecil. Jawaban orang lain baru terlihat setelah kamu menulis jawabanmu.",
    },
    description: {
      en: "Create a room, share the link, and everyone gets the same question each day. Some days test what you know, other days ask what you think. There are no accounts: a room code is the invitation.",
      id: "Buat ruang, bagikan tautannya, dan semua anggota mendapat pertanyaan yang sama setiap hari. Ada hari yang menguji pengetahuan, ada hari yang menanyakan pendapat. Tidak perlu akun: kode ruang adalah undangannya.",
    },
    highlights: {
      en: [
        "Hidden answers never leave the database. The query returns an empty value until you have answered.",
        "An AI model writes each question in English and Indonesian. If it fails, a prepared question takes its place.",
        "Notifications never contain the question, because they pass through the browser vendor’s servers.",
      ],
      id: [
        "Jawaban yang masih tersembunyi tidak pernah keluar dari database. Query-nya mengembalikan nilai kosong sampai kamu menjawab.",
        "Model AI menulis setiap pertanyaan dalam bahasa Inggris dan Indonesia. Kalau gagal, pertanyaan cadangan yang dipakai.",
        "Notifikasi tidak pernah memuat isi pertanyaan, karena notifikasi melewati server pembuat browser.",
      ],
    },
    stack: ["Next.js", "TypeScript", "Neon Postgres", "Web Push", "Zod"],
    accent: "lime",
    featured: true,
    liveUrl: "/lab/daily-questions",
    repositoryUrl: "https://github.com/AkipTsaqif/Portfolio",
  },
  {
    slug: "kelak",
    title: "Kelak",
    period: { en: "2026", id: "2026" },
    role: { en: "Solo project", id: "Proyek solo" },
    summary: {
      en: "Save places you want to visit, research them, and turn them into an itinerary.",
      id: "Simpan tempat yang ingin dikunjungi, riset, lalu susun jadi itinerary.",
    },
    description: {
      en: "Kelak keeps places on a map with their sources, opening hours, and notes. An AI agent can do research through the same rules as the app, and the owner decides what stays.",
      id: "Kelak menyimpan tempat di peta lengkap dengan sumber, jam buka, dan catatannya. Agen AI bisa ikut riset lewat aturan yang sama dengan aplikasinya, dan pemiliknya yang menentukan apa yang dipakai.",
    },
    highlights: {
      en: [
        "An MCP server gives AI agents 13 tools, such as place search, sources, and opening hours. Each user has their own key, and a revoked key stops working at once.",
        "When an agent answers feedback, its changes are only a proposal. Nothing changes until the user accepts.",
        "The itinerary compares each stop with its opening hours, and says clearly that travel times are estimates.",
      ],
      id: [
        "Server MCP memberi agen AI 13 tool, misalnya pencarian tempat, sumber, dan jam buka. Setiap pengguna punya kunci sendiri, dan kunci yang dicabut langsung berhenti berfungsi.",
        "Saat agen membalas masukan, perubahannya hanya berupa usulan. Tidak ada yang berubah sampai pengguna menerimanya.",
        "Itinerary membandingkan setiap tujuan dengan jam bukanya, dan menjelaskan bahwa waktu tempuhnya hanya perkiraan.",
      ],
    },
    stack: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Drizzle",
      "MapLibre",
      "MCP",
    ],
    accent: "coral",
    featured: true,
    availability: {
      en: "Private app, by invitation only.",
      id: "Aplikasi privat, hanya lewat undangan.",
    },
    image: {
      src: "/projects/kelak.webp",
      width: 1600,
      height: 828,
      alt: {
        en: "Kelak showing ten saved beaches on a map of southern West Java",
        id: "Kelak menampilkan sepuluh pantai tersimpan di peta Jawa Barat bagian selatan",
      },
      orientation: "landscape",
    },
  },
  {
    slug: "roadbook",
    title: "Roadbook",
    period: { en: "2026", id: "2026" },
    role: { en: "Solo project", id: "Proyek solo" },
    summary: {
      en: "An Android trip recorder for car and motorcycle rides. Trips stay on the phone.",
      id: "Perekam perjalanan Android untuk mobil dan motor. Data perjalanannya tetap di HP.",
    },
    description: {
      en: "Roadbook records a ride in the background, then shows the route, speed, and stops. It has no account and no cloud. Trips can be exported as GPX or backed up to a folder you choose.",
      id: "Roadbook merekam perjalanan di latar belakang, lalu menampilkan rute, kecepatan, dan titik berhenti. Tidak ada akun dan tidak ada cloud. Perjalanan bisa diekspor sebagai GPX atau dicadangkan ke folder pilihanmu.",
    },
    highlights: {
      en: [
        "If Android stops the app during a ride, Roadbook finds the unfinished trip and continues it in a new segment.",
        "The time the app was not running counts as a pause, not as riding time.",
        "Replay shortens manual pauses and GPS gaps, so a long break does not freeze the map.",
      ],
      id: [
        "Kalau Android menghentikan aplikasi di tengah perjalanan, Roadbook menemukan perjalanan yang belum selesai dan melanjutkannya di segmen baru.",
        "Waktu saat aplikasi tidak berjalan dihitung sebagai jeda, bukan waktu berkendara.",
        "Pemutaran ulang memendekkan jeda manual dan celah GPS, jadi istirahat panjang tidak membuat peta diam.",
      ],
    },
    stack: ["Kotlin", "Jetpack Compose", "Room", "Hilt", "MapLibre"],
    accent: "lime",
    featured: true,
    availability: {
      en: "Personal app, not on the Play Store.",
      id: "Aplikasi pribadi, tidak ada di Play Store.",
    },
    image: {
      src: "/projects/roadbook.webp",
      width: 652,
      height: 1280,
      alt: {
        en: "Roadbook history screen with recorded trips on a map of Java",
        id: "Layar riwayat Roadbook dengan rekaman perjalanan di peta Pulau Jawa",
      },
      orientation: "portrait",
    },
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function resolveProject(
  project: Project,
  locale: Locale,
): ResolvedProject {
  return {
    slug: project.slug,
    title: project.title,
    period: project.period[locale],
    role: project.role[locale],
    summary: project.summary[locale],
    description: project.description[locale],
    highlights: project.highlights[locale],
    stack: project.stack,
    accent: project.accent,
    featured: project.featured,
    image: project.image
      ? {
          src: project.image.src,
          width: project.image.width,
          height: project.image.height,
          alt: project.image.alt[locale],
          orientation: project.image.orientation,
        }
      : undefined,
    liveUrl: project.liveUrl,
    repositoryUrl: project.repositoryUrl,
    availability: project.availability?.[locale],
  };
}
