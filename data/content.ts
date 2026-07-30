export interface Experience {
  id: string;
  company: string;
  location: string;
  type: string;
  role: string;
  period: string;
  achievements: string[];
}

export interface Project {
  id: string;
  title: string;
  role: string;
  period: string;
  tag: string;
  size: "large" | "medium";
  image: string;
  summary: string;
  problem: string;
  approach: string;
  tools: string[];
  result: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer?: string;
  year: string;
  link?: string;
}

export interface Achievement {
  id: string;
  title: string;
  event: string;
  date: string;
  link: string;
}

export interface LeadershipRole {
  id: string;
  title: string;
  organization: string;
  period: string;
  description: string;
}

export interface Language {
  name: string;
  level: string;
}

export const siteConfig = {
  name: "Fadiel Muhammad",
  title: "Fadiel Muhammad — Fullstack & Automation Developer",
  description:
    "Mahasiswa Diploma Information Technology di Politeknik Takumi, pemegang sertifikat NAT Test N3. Aktif dalam berbagai inisiatif pengembangan software selama masa studi — mulai dari membangun aplikasi web dengan PHP dan framework Laravel, mengembangkan aplikasi Android dengan Dart dan Flutter, hingga membuat modul performa tinggi dengan C++.",
  email: "fadiel.muhammad@example.com",
  linkedin: "https://linkedin.com/in/fadielmuhammad",
  github: "https://github.com/fadielmuhammad",
  eyebrow: "FULLSTACK & AUTOMATION DEVELOPER",
  heroHeadline: "Building reliable web, mobile & automation systems.",
  heroBio:
    "Mahasiswa Diploma Information Technology di Politeknik Takumi, pemegang sertifikat NAT Test N3. Dikenal sebagai profesional yang andal dengan kemampuan kerja tim yang kuat, selalu berusaha memberikan solusi pemrograman yang akurat dan efisien.",
  aboutBio:
    "Mahasiswa Diploma Information Technology di Politeknik Takumi, pemegang sertifikat NAT Test N3. Aktif dalam berbagai inisiatif pengembangan software selama masa studi — mulai dari membangun aplikasi web dengan PHP dan framework Laravel, mengembangkan aplikasi Android dengan Dart dan Flutter, hingga membuat modul performa tinggi dengan C++. Dikenal sebagai profesional yang andal dengan kemampuan kerja tim yang kuat, selalu berusaha memberikan solusi pemrograman yang akurat dan efisien.",
  profileImage: "/profile/avatar-placeholder.svg",
};

export const education = {
  school: "Takumi Polytechnic",
  degree: "Diploma Information Technology",
  period: "Sep 2023 - Present",
  gpa: 3.76,
  gpaMax: 4.0,
};

export const stats = [
  { label: "GPA", value: 3.76, suffix: "/4.00" },
  { label: "Certifications", value: 7, suffix: "+" },
  { label: "Projects Built", value: 2, suffix: "+" },
];

export const experiences: Experience[] = [
  {
    id: "nusha-digital",
    company: "PT Nusha Digital Solutions",
    location: "East Jakarta",
    type: "Remote",
    role: "Android Developer",
    period: "Jan 2026 - Apr 2026",
    achievements: [
      "Mengembangkan dan memelihara aplikasi Android menggunakan Flutter, fokus pada front-end development.",
      "Merancang dan mengimplementasikan UI responsif.",
      "Berkolaborasi dengan tim lintas fungsi untuk menghasilkan solusi mobile yang scalable dan maintainable.",
    ],
  },
  {
    id: "digital-edge",
    company: "Digital Edge Indonesia",
    location: "South Jakarta",
    type: "On-site",
    role: "Automation Engineer",
    period: "Jul 2025 - Dec 2025",
    achievements: [
      "Mengembangkan dan mengimplementasikan solusi otomasi untuk aplikasi web internal guna meningkatkan efisiensi dan reliabilitas operasional.",
      "Berkolaborasi dengan vendor IT dan stakeholder internal, menerjemahkan kebutuhan bisnis menjadi solusi teknis.",
      "Mengoordinasikan komunikasi antar tim dan memfasilitasi kolaborasi antar departemen.",
      "Mempresentasikan fitur aplikasi, progress, dan hasil ke manajemen dan tim terkait.",
    ],
  },
];

export const projects: Project[] = [
  {
    id: "sop-eop-gamification",
    title: "Multiplatform SOP/EOP System Gamification",
    role: "Fullstack Developer",
    period: "Feb 2026 - Present",
    tag: "Final Project",
    size: "large",
    image: "/projects/sop-eop-placeholder.svg",
    summary:
      "Membangun sistem SOP/EOP multiplatform (web & mobile) dengan gamifikasi, offline sync, dan akses berbasis VPN untuk meningkatkan kepatuhan SOP/EOP dan efisiensi operasional di data center.",
    problem:
      "Data center membutuhkan sistem SOP/EOP yang dapat diakses multiplatform dengan kepatuhan terukur dan operasional yang efisien.",
    approach:
      "Membangun sistem SOP/EOP multiplatform (web & mobile) dengan gamifikasi, offline sync, dan akses berbasis VPN.",
    tools: ["Laravel", "Flutter", "PHP", "RESTful API", "VPN"],
    result:
      "Meningkatkan kepatuhan SOP/EOP dan efisiensi operasional di data center.",
  },
  {
    id: "game-quiz-android",
    title: "Game Quiz Android App",
    role: "Fullstack Developer",
    period: "Oct 2024 - Apr 2025",
    tag: "Mobile App",
    size: "medium",
    image: "/projects/quiz-app-placeholder.svg",
    summary:
      "Mengembangkan game quiz kompetitif Android menggunakan Dart dan Flutter dengan enam kategori interaktif berbeda. Mengimplementasikan real-time score tracking, dynamic question pool, animated transitions, dan state management dengan Provider untuk gameplay yang smooth dan leaderboard yang akurat.",
    problem:
      "Kebutuhan akan game quiz kompetitif Android dengan gameplay interaktif dan leaderboard yang akurat.",
    approach:
      "Mengembangkan game quiz kompetitif Android menggunakan Dart dan Flutter dengan enam kategori interaktif berbeda, real-time score tracking, dynamic question pool, animated transitions, dan state management dengan Provider.",
    tools: ["Dart", "Flutter", "Provider"],
    result:
      "Gameplay yang smooth dan leaderboard yang akurat dengan enam kategori interaktif berbeda.",
  },
];

export const technicalSkills = {
  "Web Development": [
    "HTML",
    "CSS",
    "JavaScript",
    "PHP",
    "jQuery",
    "Bootstrap",
    "Laravel",
    "Flutter",
    "RESTful API",
  ],
  "System Development Tools": ["GitHub", "Postman", "Arduino IDE"],
  "Office Tools": ["Microsoft Word", "Excel", "PowerPoint"],
};

export const softSkills = [
  "Good time management",
  "Strong teamwork ability",
  "Effective communication",
  "Fast adaptability",
];

export const certifications: Certification[] = [
  {
    id: "nat-n3",
    name: "NAT Test - Level N3",
    year: "Dec 2024",
  },
  {
    id: "bnsp-web",
    name: "Junior Web Programmer",
    issuer: "Badan Nasional Sertifikasi Profesi/BNSP",
    year: "Aug 2025",
  },
  {
    id: "power-basics",
    name: "Power Basics",
    issuer: "Nusantara Academy",
    year: "2025",
  },
  {
    id: "safety-basics",
    name: "Safety Basics",
    issuer: "Nusantara Academy",
    year: "2025",
  },
  {
    id: "infra-basics",
    name: "Infrastructure Basics",
    issuer: "Nusantara Academy",
    year: "2025",
  },
  {
    id: "design-networking",
    name: "Design, Construction, Operation, Networking",
    issuer: "Nusantara Academy",
    year: "2025",
  },
  {
    id: "cooling-basics",
    name: "Cooling Basics",
    issuer: "Nusantara Academy",
    year: "2025",
  },
];

export const certificatesCollectionLink = "https://bit.ly/Sertifikat_FadielMuh";

export const achievement: Achievement = {
  id: "iite-gold",
  title: "Gold Medal",
  event: "4th International Innovation Technology Expo (IITE) 2024",
  date: "July 2024",
  link: "https://bit.ly/Fadiel_Achiev",
};

export const languages: Language[] = [
  { name: "Indonesia", level: "Native" },
  { name: "English", level: "Intermediate (ITEP B1 / TOEFL 507)" },
  { name: "Japan", level: "Professional (Level N3)" },
];

export const leadershipRoles: LeadershipRole[] = [
  {
    id: "hitech-pr",
    title: "Head of Public Relations Division",
    organization: "Information Technology Student Association (HITECH)",
    period: "Jan 2024 - Feb 2026",
    description:
      "Memimpin divisi public relations, mengelola komunikasi dan penyebaran informasi untuk asosiasi.",
  },
  {
    id: "bem-talent",
    title: "Talent & Interest Division",
    organization: "Student Executive Board (BEM) Politeknik Takumi",
    period: "Jan 2024 - Jan 2026",
    description:
      "Merencanakan dan mengorganisir kegiatan untuk mengembangkan bakat dan minat mahasiswa.",
  },
  {
    id: "takumi-festival",
    title: "Event Chairperson",
    organization: "Takumi Festival, Politeknik Takumi",
    period: "May 2025",
    description:
      "Bertanggung jawab atas perencanaan, koordinasi, dan eksekusi seluruh rangkaian acara Takumi Festival.",
  },
];

export const skillMarquee = [
  "Laravel",
  "Flutter",
  "PHP",
  "Dart",
  "C++",
  "JavaScript",
  "RESTful API",
  "GitHub",
];

export const navLinks = [
  { label: "Work", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];
