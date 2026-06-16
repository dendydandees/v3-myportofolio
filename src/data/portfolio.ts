export interface Project {
  id: string;
  name: string;
  description: string;
  tags: string[];
  aspect: "4/5" | "3/4" | "16/9" | "1/1" | "21/9";
  color: string;
}

export const projects: Project[] = [
  {
    id: "nebulaos",
    name: "NebulaOS",
    description: "A cloud-native operating system interface built for next-gen distributed computing.",
    tags: ["React", "Node.js", "GraphQL"],
    aspect: "4/5",
    color: "#1a1a2e",
  },
  {
    id: "prism-studio",
    name: "Prism Studio",
    description: "Real-time 3D design tool for creating immersive digital art experiences.",
    tags: ["Three.js", "WebGL", "GLSL"],
    aspect: "1/1",
    color: "#0f3460",
  },
  {
    id: "flux-pipeline",
    name: "Flux Pipeline",
    description: "Intelligent CI/CD orchestration platform with ML-powered optimization.",
    tags: ["TypeScript", "AWS", "Docker"],
    aspect: "3/4",
    color: "#16213e",
  },
  {
    id: "synth-wave",
    name: "Synth Wave",
    description: "Collaborative music creation platform with real-time audio synthesis and sharing.",
    tags: ["Rust", "WASM", "WebRTC"],
    aspect: "21/9",
    color: "#1a1a2e",
  },
];

export interface Photo {
  id: string;
  title: string;
  location: string;
  year: string;
  aspect: "4/5" | "3/4" | "16/9" | "1/1" | "21/9";
  gradient: string;
}

export const photos: Photo[] = [
  {
    id: "photo-1",
    title: "Urban Geometry",
    location: "Tokyo",
    year: "2024",
    aspect: "4/5",
    gradient: "linear-gradient(135deg, #2d3436, #636e72)",
  },
  {
    id: "photo-2",
    title: "Morning Haze",
    location: "Kyoto",
    year: "2024",
    aspect: "3/4",
    gradient: "linear-gradient(135deg, #636e72, #b2bec3)",
  },
  {
    id: "photo-3",
    title: "Golden Hour",
    location: "San Francisco",
    year: "2023",
    aspect: "21/9",
    gradient: "linear-gradient(135deg, #dfe6e9, #ffeaa7)",
  },
  {
    id: "photo-4",
    title: "Deep Blue",
    location: "Iceland",
    year: "2023",
    aspect: "1/1",
    gradient: "linear-gradient(135deg, #0984e3, #74b9ff)",
  },
  {
    id: "photo-5",
    title: "Neon Nights",
    location: "Osaka",
    year: "2024",
    aspect: "4/5",
    gradient: "linear-gradient(135deg, #2d3436, #6c5ce7)",
  },
  {
    id: "photo-6",
    title: "Silent Forest",
    location: "Oregon",
    year: "2023",
    aspect: "21/9",
    gradient: "linear-gradient(135deg, #55a3a4, #00b894)",
  },
  {
    id: "photo-7",
    title: "Cherry Bloom",
    location: "Nara",
    year: "2024",
    aspect: "1/1",
    gradient: "linear-gradient(135deg, #fd79a8, #e84393)",
  },
  {
    id: "photo-8",
    title: "Desert Sun",
    location: "Arizona",
    year: "2023",
    aspect: "4/5",
    gradient: "linear-gradient(135deg, #fdcb6e, #e17055)",
  },
];

export interface Experience {
  id: string;
  year: string;
  company: string;
  role: string;
  description: string;
  skills: string[];
}

export const experiences: Experience[] = [
  {
    id: "exp-1",
    year: "2022 — Present",
    company: "Vercel",
    role: "Senior Software Engineer",
    description: "Leading the developer experience team, building tools used by millions of developers worldwide. Architecting next-gen deployment infrastructure and edge computing solutions.",
    skills: ["Next.js", "React", "Edge Runtime", "Turbopack"],
  },
  {
    id: "exp-2",
    year: "2020 — 2022",
    company: "Stripe",
    role: "Software Engineer II",
    description: "Designed and implemented payment processing microservices handling billions in transactions. Built real-time fraud detection systems with sub-100ms latency.",
    skills: ["Go", "Ruby", "Kubernetes", "gRPC"],
  },
  {
    id: "exp-3",
    year: "2018 — 2020",
    company: "Figma",
    role: "Frontend Engineer",
    description: "Core contributor to the WebGL rendering engine. Optimized canvas performance by 40% and implemented real-time multiplayer editing features.",
    skills: ["TypeScript", "WebGL", "WebAssembly", "CRDT"],
  },
  {
    id: "exp-4",
    year: "2016 — 2018",
    company: "Google",
    role: "Software Engineer",
    description: "Worked on the Chrome DevTools team, improving debugging performance and developer ergonomics. Shipped features used by 10M+ developers.",
    skills: ["C++", "JavaScript", "V8", "Chrome"],
  },
];
