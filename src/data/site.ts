export type YearMonth = `${number}-${"01" | "02" | "03" | "04" | "05" | "06" | "07" | "08" | "09" | "10" | "11" | "12"}`;

export const persona = {
  name: "Dendy Dharmawan",
  role: "Software Engineer",
  city: "Jember",
  country: "Indonesia",
  timeZone: "Asia/Jakarta",
  email: "dendydharmawanq@gmail.com",
  availability: "Open to freelance — selectively",
  intro: [
    "Software engineer in Jember, Indonesia. I have shipped products for teams in Singapore, Australia, and Indonesia — currently building at Fisiohome.",
    "Off-duty, I photograph East Java.",
  ],
  links: [
    { label: "GitHub", href: "https://github.com/dendydandees" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/dendy-dharmawan/" },
    { label: "CV", href: "https://drive.google.com/file/d/1fr0gBTJZNOmFFd2lRghNTQ-_ElUxpVIH/view?usp=sharing" },
  ],
} as const;

export type Work = {
  company: string;
  url?: string;
  role: string;
  start: YearMonth;
  end: YearMonth | "present";
  place: string;
  info: string;
  stack: string[];
};

export const work: Work[] = [
  {
    company: "Fisiohome",
    url: "https://fisiohome.id/",
    role: "Software Engineer",
    start: "2024-10",
    end: "present",
    place: "Indonesia, remote",
    info: "Lead engineering direction and technical strategy in telemedicine, setting standards and steering the roadmap end to end.",
    stack: ["Next.js", "Go Fiber", "Ruby on Rails"],
  },
  {
    company: "Shippit",
    url: "https://www.shippit.com/",
    role: "Software Engineer",
    start: "2024-07",
    end: "2024-10",
    place: "Australia, remote",
    info: "Shipped features across end-to-end logistics — first mile, freight forwarding, customs, and last mile — for a distributed Australian team, working remote from Indonesia.",
    stack: ["Ruby on Rails", "Next.js", "Nest.js"],
  },
  {
    company: "Luwjistik",
    url: "https://www.instagram.com/lifeatluwjistik/",
    role: "Senior Frontend Engineer",
    start: "2024-01",
    end: "2024-07",
    place: "Singapore, remote",
    info: "Guarded code quality and standards across end-to-end logistics — first mile to last mile — optimized the app for speed and scale, and mentored contributors toward continuous improvement.",
    stack: ["Ruby on Rails", "Remix.js", "Express.js"],
  },
  {
    company: "Luwjistik",
    url: "https://www.instagram.com/lifeatluwjistik/",
    role: "Frontend Engineer",
    start: "2022-01",
    end: "2024-01",
    place: "Singapore, remote",
    info: "Initiated and grew a repository of front-end projects for internal, external and partner clients in end-to-end logistics, and kept frameworks and dependencies current over time.",
    stack: ["Nuxt.js", "Ruby on Rails", "Express.js"],
  },
  {
    company: "Machine Vision Indonesia",
    role: "Frontend Web Developer",
    start: "2021-09",
    end: "2021-12",
    place: "Indonesia",
    info: "Built an internal web library to speed up form creation, plus a master-data app for centralized manufacturing data, used across web and embedded systems.",
    stack: ["Nuxt.js", "Nest.js"],
  },
  {
    company: "Telkom Indonesia",
    url: "https://www.telkom.co.id/",
    role: "Software Engineer (intern)",
    start: "2020-09",
    end: "2021-02",
    place: "Indonesia, remote",
    info: "Built and maintained critical web products, a landing page, a job-search platform and a B2B account portal, under Scrum.",
    stack: ["Nuxt.js", "Ruby on Rails"],
  },
];

export type ArchiveProject = {
  title: string;
  year: number;
  kind: string;
  context: string;
  stack: string[];
  info: string;
  site?: string;
  url?: string;
};

export const archive: ArchiveProject[] = [
  { title: "Arakawan", year: 2026, kind: "Cloud map of Indonesia", context: "Personal", stack: ["JavaScript", "MapLibre GL JS", "Python"], info: "One slider moves from the last 24 hours of satellite images to a forecast about two days ahead. Tap a point on the map to see its clouds, rain and temperature.", site: "https://arakawan.vercel.app", url: "https://github.com/dendydandees/arakawan" },
  { title: "ask-quota", year: 2026, kind: "Claude Code quota breakdown CLI", context: "Personal", stack: ["Go"], info: "Breaks your Claude Code quota down per task and project by reading local transcripts — no transcript text ever leaves the machine.", url: "https://github.com/dendydandees/ask-quota" },
  { title: "lokabaku", year: 2026, kind: "Indonesian address normalizer", context: "Personal", stack: ["Go"], info: "Parses messy Indonesian addresses into structured JSON with Kemendagri/BPS wilayah codes and coordinates — offline, zero dependencies, no LLM.", url: "https://github.com/dendydandees/lokabaku" },
  { title: "telisik", year: 2026, kind: "OSINT & infosec learning toolkit (planned)", context: "Personal", stack: ["Go", "Next.js"], info: "Planning stage — PRFAQ and plan written, no code yet. Goal: open-source intelligence and infosec techniques in the browser, a detection paired to every technique, files never leaving the device.", url: "https://github.com/dendydandees/telisik" },
  { title: "Portfolio v3", year: 2026, kind: "Personal site", context: "Personal", stack: ["Astro", "Svelte"], info: "The third iteration of this site — Astro and Svelte, static output, with a separate room for the photographs.", url: "https://github.com/dendydandees/v3-myportofolio" },
  { title: "Permisi Paket", year: 2021, kind: "Order tracking tool", context: "Personal", stack: ["Next.js"], info: "Check where every online order actually is, from one place." },
  { title: "Instant WhatsApp", year: 2021, kind: "Messaging utility", context: "Personal", stack: ["Vue.js"], info: "Message any number on WhatsApp without saving it to your contacts first." },
  { title: "Portfolio v2", year: 2021, kind: "Personal site", context: "Personal", stack: ["Nuxt.js", "PostgreSQL"], info: "The second iteration of this site." },
  { title: "Diagnose", year: 2021, kind: "Health screening app", context: "Politeknik Negeri Jakarta", stack: ["Laravel 8", "MySQL"], info: "Early screening for anxiety disorders from reported symptoms, pointing toward a professional for diagnosis." },
  { title: "Task App", year: 2020, kind: "Productivity app", context: "Politeknik Negeri Jakarta", stack: ["Laravel 8", "MySQL"], info: "Keep track of every activity you do, privately." },
  { title: "ChatAja Jobs", year: 2020, kind: "Job search portal", context: "Telkom Indonesia", stack: ["Nuxt.js"], info: "Job search and posting inside ChatAja Messenger." },
  { title: "ChatAja B2B", year: 2020, kind: "Merchant platform", context: "Telkom Indonesia", stack: ["Nuxt.js"], info: "Merchants create, upgrade and verify their ChatAja Official Account." },
  { title: "ChatAja Landing", year: 2020, kind: "Product landing page", context: "Telkom Indonesia", stack: ["Ruby on Rails"], info: "Landing page for ChatAja, an Indonesian-built messenger for web, Android and iOS." },
  { title: "Portfolio v1", year: 2020, kind: "Personal site", context: "Personal", stack: ["JavaScript", "HTML"], info: "Where it started, hand-built to learn how the web fits together." },
];

export type PhotoEntry = {
  id: string;
  file: string;
  title: string;
  place?: string;
  year?: number;
};

// Order is curatorial: the strip reads left to right in this sequence.
export const photos: PhotoEntry[] = [
  { id: "P-01", file: "500pxdownload.com-287986865.webp", title: "Water Carrier" },
  { id: "P-02", file: "500pxdownload.com-300555247.webp", title: "Big G, Empty Chairs" },
  { id: "P-03", file: "500pxdownload.com-287986597.webp", title: "Tugu, Reflected", place: "Malang" },
  { id: "P-04", file: "500pxdownload.com-287986587.webp", title: "Irrigation Line" },
  { id: "P-05", file: "500pxdownload.com-287986941.webp", title: "Driftwood, Still Water" },
  { id: "P-06", file: "500pxdownload.com-297090883.webp", title: "Banyumala Twin Falls", place: "Bali" },
  { id: "P-07", file: "500pxdownload.com-287986539.webp", title: "Dozer and the Ridge" },
  { id: "P-08", file: "500pxdownload.com-297090881.webp", title: "Jersey Market" },
  { id: "P-09", file: "500pxdownload.com-287986549.webp", title: "Ridge to the Crater", place: "Kawah Ijen" },
  { id: "P-10", file: "500pxdownload.com-287986791.webp", title: "Balai Kota, Grey Day", place: "Malang" },
  { id: "P-11", file: "500pxdownload.com-287986665.webp", title: "Walking the Log" },
  { id: "P-12", file: "500pxdownload.com-287986553.webp", title: "Sulfur Baskets", place: "Kawah Ijen" },
  { id: "P-13", file: "500pxdownload.com-287986613.webp", title: "Three on the Hood" },
  { id: "P-14", file: "500pxdownload.com-287986563.webp", title: "Suramadu, from the Boats", place: "Surabaya" },
  { id: "P-15", file: "500pxdownload.com-287930443.webp", title: "Neo Soho, Hazy", place: "Jakarta" },
  { id: "P-16", file: "500pxdownload.com-297090879.webp", title: "Sunrise Bench" },
  { id: "P-17", file: "500pxdownload.com-287986561.webp", title: "One Boat, One Bridge", place: "Surabaya" },
  { id: "P-18", file: "500pxdownload.com-297090897.webp", title: "Lake Watchers" },
  { id: "P-19", file: "500pxdownload.com-287986543.webp", title: "Valley of Palms" },
  { id: "P-20", file: "500pxdownload.com-287986523.webp", title: "Barca Kid" },
  { id: "P-21", file: "500pxdownload.com-287930473.webp", title: "Transjakarta, Smog Hour", place: "Jakarta" },
  { id: "P-22", file: "500pxdownload.com-287932015.webp", title: "Field of Towers", place: "Jakarta" },
  { id: "P-23", file: "500pxdownload.com-300555241.webp", title: "Google for Startups", place: "Jakarta" },
  { id: "P-24", file: "500pxdownload.com-300555245.webp", title: "Directory, Floors 2-6" },
  { id: "P-25", file: "500pxdownload.com-287986571.webp", title: "Median at Midnight" },
  { id: "P-26", file: "500pxdownload.com-287986657.webp", title: "Dead Wood, Warm Fog" },
  { id: "P-27", file: "500pxdownload.com-287986551.webp", title: "Fishing Under the Flyover" },
  { id: "P-28", file: "500pxdownload.com-300555243.webp", title: "Server-side Microfrontends", place: "Bukalapak HQ", year: 2019 },
  { id: "P-29", file: "500pxdownload.com-287986601.webp", title: "Stasiun Malang, After Rain", place: "Malang" },
  { id: "P-30", file: "500pxdownload.com-297090851.webp", title: "Car Free Day", place: "Jakarta" },
  { id: "P-31", file: "500pxdownload.com-287986843.webp", title: "Wheel and Steps" },
  { id: "P-32", file: "500pxdownload.com-287986663.webp", title: "Steam Over the Crater" },
  { id: "P-33", file: "500pxdownload.com-297091013.webp", title: "Do Not Cross" },
  { id: "P-34", file: "500pxdownload.com-287986943.webp", title: "Bottle at the Waterline" },
  { id: "P-35", file: "500pxdownload.com-297090853.webp", title: "Shift Break, Riot Shields" },
  { id: "P-36", file: "500pxdownload.com-287986603.webp", title: "Downhill, Long Exposure" },
  { id: "P-37", file: "500pxdownload.com-300555229.webp", title: "NET., After Dark" },
  { id: "P-38", file: "500pxdownload.com-287986793.webp", title: "Balai Kota, Lily Pond", place: "Malang" },
  { id: "P-39", file: "500pxdownload.com-287986715.webp", title: "Behind the Gate" },
  { id: "P-40", file: "500pxdownload.com-287986713.webp", title: "Mosque Steps, Midday" },
  { id: "P-41", file: "500pxdownload.com-287986847.webp", title: "Board and Shadow" },
  { id: "P-42", file: "500pxdownload.com-287986557.webp", title: "The Jetty" },
  { id: "P-43", file: "500pxdownload.com-287986609.webp", title: "Waxing Gibbous" },
  { id: "P-44", file: "500pxdownload.com-287986813.webp", title: "Downpour, Windshield" },
  { id: "P-45", file: "500pxdownload.com-287986525.webp", title: "Girl, Bicycle, Wall" },
];
