export interface NavItem {
  label: string;
  href: string;
}

export interface ProfileData {
  name: string;
  monogram: string;
  headline: string;
  eyebrow: string;
  summary: string;
  location: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  resumePath: string;
  resumeFilename: string;
  availabilityNote: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  summary: string;
  highlights: string;
  tags: string[];
  repoUrl?: string;
  status: 'flagship' | 'featured' | 'standard' | 'archived';
  statusLabel: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  mode: string;
  bullets: string[];
}

export interface SkillGroup {
  category: string;
  description: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
}

export interface AchievementItem {
  title: string;
  badge: string;
  year: string;
  description: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  platform?: string;
}

export interface PortfolioData {
  seo: {
    title: string;
    description: string;
  };
  nav: NavItem[];
  profile: ProfileData;
  projects: ProjectItem[];
  experience: ExperienceItem[];
  skills: SkillGroup[];
  education: EducationItem[];
  achievement: AchievementItem;
  certifications: CertificationItem[];
}

export const portfolioData: PortfolioData = {
  seo: {
    title: 'VijayKumar S — MCA Graduate & Software Enthusiast',
    description:
      'Personal portfolio of VijayKumar S, an MCA graduate building practical web, Python, CLI, and AI tools.',
  },
  nav: [
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' },
  ],
  profile: {
    name: 'VijayKumar S',
    monogram: 'VK',
    eyebrow: 'MCA Graduate • Open to Software, Web, Python/AI & IT Roles',
    headline: 'MCA Graduate — Building Practical Web, Python & AI Tools',
    summary:
      'Motivated Master of Computer Application (MCA) graduate with a strong foundation in web technologies, Python, and modern AI tools. Focused on writing clean solutions, learning fast, and contributing effectively to engineering and technology teams.',
    location: 'Namakkal, Tamil Nadu, India',
    email: 'vijaykumar.svk01@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/vijay-kumar-s-2001',
    githubUrl: 'https://github.com/VijayTheDev',
    resumePath: '/resume/VijayKumar_S_Resume.pdf',
    resumeFilename: 'VijayKumar_S_Resume.pdf',
    availabilityNote: 'Open to entry-level software, web, Python/AI, and technology roles.',
  },
  projects: [
    {
      id: 'vernam-cli',
      title: 'VERNAM CLI',
      summary:
        'Standalone CLI and interactive TUI file encryption utility adapted from the open-source VERNAM web tool and compiled with Deno into a single native executable.',
      highlights:
        'Built offline terminal workflows on libsodium (XChaCha20-Poly1305 & Argon2id13) with constant O(1) memory streaming, recursive batch directory processing, container header inspection, atomic file writes, and a BIP-0039 passphrase generator.',
      tags: ['Deno', 'JavaScript', 'CLI / TUI', 'libsodium', 'Cryptography'],
      repoUrl: 'https://github.com/VijayTheDev/vernam-cli',
      status: 'flagship',
      statusLabel: 'Flagship • Open Source',
    },
    {
      id: 'batch-search-pro',
      title: 'Batch Search Pro Extension',
      summary:
        'Privacy-focused Firefox WebExtension (Manifest V3) for batch-searching multiple queries across search engines or opening direct URLs via toolbar popup and sidebar.',
      highlights:
        'Engineered with zero in-page DOM injection (no content scripts), strict MV3 CSP, Zero-Disk Ephemeral Memory in Private Windows, automatic HTTPS enforcement, Smart URL Auto-Detector, and .txt/.csv batch import.',
      tags: ['JavaScript', 'WebExtension MV3', 'Firefox', 'HTML / CSS', 'Privacy'],
      repoUrl: 'https://github.com/VijayTheDev/Batch-Search-Pro-Extension',
      status: 'featured',
      statusLabel: 'Featured • Browser Extension',
    },
    {
      id: 'parakeet-batch-transcriber',
      title: 'Parakeet V2 Batch Transcriber',
      summary:
        'Python batch audio-to-SRT subtitle transcription pipeline powered by NVIDIA NeMo Parakeet TDT (0.6B v2), PyTorch, pydub, and FFmpeg.',
      highlights:
        'Splits >60-minute audio at detected silence boundaries via FFmpeg and pydub, then uses native word-level timestamps with punctuation priority and character-width readability limits to produce clean SRT subtitles.',
      tags: ['Python', 'NVIDIA NeMo', 'PyTorch', 'FFmpeg', 'ASR / Subtitles'],
      repoUrl: 'https://github.com/VijayTheDev/Parakeet-V2-Batch-Transcriber',
      status: 'standard',
      statusLabel: 'AI / Python Tooling',
    },
    {
      id: 'sentimate',
      title: 'SentiMate — Sentiment Analysis & Classification',
      summary:
        'Sentiment analysis web application built using Open Weaver Studio to classify user text sentiment during the ICT Academy & Open Weaver internship.',
      highlights:
        'Applied machine learning text classification workflows to categorize user-submitted text into sentiment classes.',
      tags: ['Open Weaver Studio', 'Machine Learning', 'NLP'],
      status: 'archived',
      statusLabel: 'Archived • Internship Project',
    },
  ],
  experience: [
    {
      role: 'Web Developer Intern',
      organization: 'Nexus Info',
      period: 'Dec 2023 – Mar 2024',
      mode: 'Remote',
      bullets: [
        'Developed and maintained front-end code for client websites using HTML, CSS, and JavaScript.',
        'Collaborated with designers to refine UX/UI components, improving site usability by 20%.',
      ],
    },
    {
      role: 'Data Science Intern',
      organization: 'ICT Academy & Open Weaver',
      period: 'Aug 2023 – Sept 2023',
      mode: 'Virtual',
      bullets: [
        'Built the SentiMate sentiment analysis application using Open Weaver Studio.',
        'Gained hands-on experience applying machine learning models to text classification.',
      ],
    },
  ],
  skills: [
    {
      category: 'Languages',
      description: 'Core web & scripting stack for frontend interfaces and automation.',
      items: ['HTML', 'CSS', 'JavaScript', 'Python'],
    },
    {
      category: 'Operating Systems',
      description: 'Comfortable developing and troubleshooting across desktop and Linux environments.',
      items: ['Windows (10, 11)', 'Linux (Debian, Arch, Fedora)'],
    },
    {
      category: 'Tools & Platforms',
      description: 'Everyday engineering workflow, notebook, AI, and productivity tooling.',
      items: [
        'Git & GitHub',
        'Visual Studio Code',
        'Google Colab',
        'Generative AI Tools',
        'Canva',
        'MS Office 365',
      ],
    },
  ],
  education: [
    {
      degree: 'Master of Computer Application (MCA)',
      institution: 'Excel Engineering College (Autonomous)',
      period: '2022 – 2024',
      scoreLabel: 'Aggregate',
      scoreValue: '77.3%',
    },
    {
      degree: 'Bachelor of Computer Application (BCA)',
      institution: 'Excel College for Commerce and Science',
      period: '2019 – 2022',
      scoreLabel: 'Aggregate',
      scoreValue: '79.43%',
    },
  ],
  achievement: {
    title: 'Certificate of Academic Excellence & Gold Medal',
    badge: '1st Rank • Gold Medalist',
    year: '2019 – 2020',
    description:
      "Secured 1st Rank in the BCA program (2019–2020), awarded at Excel College for Commerce and Science's Annual Day celebrations.",
  },
  certifications: [
    {
      title: 'Generative AI with Large Language Models',
      issuer: 'DeepLearning.AI & AWS',
      platform: 'Coursera',
    },
    {
      title: 'Google AI Essentials',
      issuer: 'Google',
      platform: 'Coursera',
    },
    {
      title: 'Programming with Python Professional Certificate',
      issuer: 'OpenEDG Python Institute',
    },
    {
      title: 'AI for India 2.0',
      issuer: 'GUVI & Skill India Digital',
    },
    {
      title: 'Generative AI for Everyone',
      issuer: 'DeepLearning.AI',
      platform: 'Coursera',
    },
  ],
};
