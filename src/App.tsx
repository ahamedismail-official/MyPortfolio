import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  ChevronRight,
  Menu,
  X,
  Send,
  Terminal,
  ExternalLink,
  Copy,
  Check,
  GraduationCap,
  Award,
  Cpu,
  Briefcase,
  Code2,
  MapPin,
  Sparkles,
  ArrowUpRight,
  ShieldCheck,
  Maximize2,
  FileText,
  Layers,
  Brain,
  Database,
  Cloud,
  Eye,
  Calendar,
  BookOpen,
  Download,
  AlertCircle,
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

// ==========================================
// DATA STRUCTURES
// ==========================================

const contactSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email address'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactForm = z.infer<typeof contactSchema>;

// 1. Official Patent Details (Co-Author)
const PATENT_DETAILS = {
  title: 'Cardio Vision – AI-Powered Angiogram Analysis for Arterial Blockage Detection',
  appNo: '202541023204 A',
  publishedDate: '21/03/2025',
  jurisdiction: 'The Patent Office, Government of India',
  status: 'Published in Patent Office Journal (Section 11A, The Patents Act)',
  role: 'Co-Inventor',
  pdfUrl: '/files/patent_journal.pdf',
  originalFilename: 'Patent Journal Published.pdf',
  summary: 'Deep learning medical diagnostics system that automates coronary angiogram interpretation to detect, localize, and classify arterial blockages and stenosis severity with clinical precision.',
  keyInnovations: [
    { title: 'Automated Stenosis Quantification', desc: 'Real-time assessment of arterial blockage severity with automated bounding box localization.' },
    { title: 'Vessel Tree Segmentation', desc: 'Segmentation of complex coronary vascular branches minimizing angiographic contrast artifacts.' },
    { title: 'Clinical Consistency', desc: 'Diagnostic accuracy comparable to experienced radiologists, expediting emergency cardiovascular triage.' }
  ]
};

// 2. Research Paper & Conference Presentation Details (Co-Author)
const RESEARCH_DETAILS = {
  paperTitle: 'CardioVision – AI-Powered Angiogram Analysis for Arterial Blockage Detection',
  conferenceName: "First National Conference on Innovations in Cyber Security and Information Engineering (ICSIE'25)",
  organizer: 'Karpagam Academy of Higher Education, Coimbatore, Tamil Nadu, India',
  presentationDate: '21 March 2025',
  isbn: '978-93-49019-74-4',
  paperPdfUrl: '/files/cardiovision_research_paper.pdf',
  certificateImgUrl: '/files/certificate.png',
  authors: [
    'Ahamed Ismail',
    'Vishnu Radhakrishnan',
    'Vineetha Varghese',
    'Vijayalakshmi',
    'Aishwarya'
  ],
  institution: 'Department of Computer Science and Engineering, Rathinam Technical Campus, Coimbatore, India',
  architecture: {
    model: 'Vision Transformer (ViT) Architecture',
    specs: '224x224 RGB Input • 16x16 Patch Size • 12 Transformer Layers • 12 Attention Heads • 768 Hidden Dimension',
    pipeline: 'Preprocessing (Resize/Normalize) → ViT Patch Embedding → Feature Extraction → Blockage Severity Classification → Hospital Recommendation',
    frontend: 'Interactive UI with drag-and-drop angiogram upload, real-time feedback, and location-based hospital mapping',
    backend: 'Flask REST API with PyTorch inference endpoints, secure file validation, and clinical logging'
  }
};

// 3. Projects Catalog
const PROJECTS = [
  {
    id: 'cardiovision',
    number: '01',
    title: 'CardioVision.AI',
    category: 'AI & Computer Vision',
    timeline: 'Live Production',
    problem: 'Detecting subtle angiogram blockages in MRI and fluoroscopic scans for early diagnosis is prone to human oversight.',
    solution: 'AI-based diagnostic engine utilizing Vision Transformers (ViT) and deep learning to detect, segment, and classify arterial blockage severity with clinical precision.',
    process: 'Fine-tuned ViT (16x16 patch size, 12 layers, 12 attention heads), Flask REST API for real-time inference, and location-based medical recommendation system.',
    tech: ['Python', 'Vision Transformer (ViT)', 'PyTorch', 'Flask', 'OpenCV', 'Bootstrap', 'JavaScript'],
    logo: 'CV',
    logoBg: '#0ea5e9',
    role: 'Co-Developer',
    patentLinked: true,
    researchLinked: true,
    highlight: true,
    liveUrl: 'https://cardiovisionai-t5kz.onrender.com',
    githubUrl: 'https://github.com/ahamedismail-official/CardioVisionAI',
  },
  {
    id: 'wave2lip',
    number: '02',
    title: 'HoloCast (Wave2Lip)',
    category: 'AI & Computer Vision',
    timeline: 'Google Colab // Wav2Lip',
    problem: 'Digital communication platforms lack engaging, human-like video responses generated on-the-fly from plain text.',
    solution: 'AI system converting arbitrary text into realistic, emotion-aware talking-head video broadcasts with frame-accurate lip synchronization.',
    process: 'Employed Wav2Lip deep neural networks for accurate lip-syncing and Coqui TTS for expressive speech synthesis, configured for interactive execution via Google Colab notebook.',
    tech: ['Python', 'Wav2Lip', 'Google Colab', 'Coqui TTS', 'PyTorch', 'Streamlit', 'OpenCV'],
    logo: 'HC',
    logoBg: '#22c55e',
    role: 'Generative AI Developer',
    liveUrl: null,
    githubUrl: 'https://github.com/ahamedismail-official/Wave2lip',
    highlight: true,
  },
  {
    id: 'mask-detection',
    number: '03',
    title: 'Realtime Mask Detection',
    category: 'AI & Computer Vision',
    timeline: 'Live Production',
    problem: 'Automating high-throughput safety compliance monitoring in healthcare and public facilities during health protocols.',
    solution: 'Computer vision pipeline detecting mask compliance in multi-person video streams in real-time with sub-50ms latency.',
    process: 'Trained CNN deep learning models with TensorFlow, streamed multi-threaded video feeds with OpenCV, and wrapped with Flask for browser monitoring.',
    tech: ['Python', 'Flask', 'TensorFlow', 'OpenCV', 'HTML5', 'CSS3', 'JavaScript'],
    logo: 'MD',
    logoBg: '#eab308',
    role: 'Computer Vision Engineer',
    liveUrl: null,
    githubUrl: 'https://github.com/ahamedismail-official/FaceMaskDetection',
    highlight: true,
  }
];

// 4. Experience Data
const EXPERIENCES = [
  {
    role: 'Data Engineer & Data Analyst',
    company: 'Applexus Technology',
    location: 'Coimbatore & Chennai, Tamil Nadu',
    period: 'JUL 2025 – PRESENT',
    type: 'Full-time',
    description: [
      'Designed and maintained robust data engineering pipelines for large-scale data ingestion, transformation, and delivery across enterprise systems.',
      'Performed in-depth data analysis to generate actionable business insights, identifying trends, anomalies, and opportunities from complex datasets.',
      'Led data migration initiatives, ensuring seamless transfer and integrity of enterprise data between heterogeneous systems and platforms.',
      'Built and maintained data integration workflows connecting multiple data sources using modern ETL/ELT tools and best practices.',
      'Collaborated cross-functionally with business stakeholders to translate data requirements into scalable analytical solutions and reports.'
    ],
    tech: ['Python', 'SQL', 'SAP Datasphere', 'SAP SAC', 'Databricks', 'ETL/ELT Pipelines', 'Data Migration', 'Data Integration', 'Apache Spark', 'Power BI']
  },
  {
    role: 'Web Development Intern',
    company: 'Appin Technology',
    location: 'Coimbatore, Tamil Nadu',
    period: '2024',
    type: 'Internship',
    description: [
      'Developed responsive web applications for clients using HTML5, CSS3, and WordPress as the core stack.',
      'Delivered visually appealing web projects, collaborating closely with design team to meet client branding requirements.',
      'Gained hands-on experience in full web development lifecycle — from requirement gathering and wireframing through to deployment.',
      'Strengthened problem-solving skills and effective communication in a professional agency environment.'
    ],
    tech: ['HTML5', 'CSS3', 'WordPress', 'JavaScript', 'Web Design', 'Responsive Design']
  }
];

// 5. Skills Data
const SKILL_GROUPS = [
  {
    category: 'Programming Languages',
    icon: Code2,
    items: ['Python', 'SQL', 'JavaScript (ES6+)', 'C']
  },
  {
    category: 'Data Engineering',
    icon: Layers,
    items: ['ETL/ELT Pipelines', 'Data Migration', 'Data Integration', 'Data Warehousing', 'Pipeline Orchestration']
  },
  {
    category: 'Data Analysis & BI',
    icon: Sparkles,
    items: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Tableau', 'Power BI', 'Business Analytics']
  },
  {
    category: 'Databases & Storage',
    icon: Database,
    items: ['MySQL', 'PostgreSQL', 'MS SQL Server', 'Delta Lake']
  },
  {
    category: 'Cloud, DevOps & Tools',
    icon: Cloud,
    items: ['Azure', 'Git & GitHub', 'Jupyter Notebook', 'VS Code']
  },
  {
    category: 'AI, ML & Vision',
    icon: Brain,
    items: ['Vision Transformers (ViT)', 'PyTorch', 'TensorFlow', 'OpenCV', 'Scikit-learn', 'Generative AI', 'Prompt Engineering']
  },
  {
    category: 'Enterprise Data Platforms',
    icon: Database,
    items: ['SAP Datasphere', 'SAP SAC (Analytics Cloud)', 'Databricks', 'Databricks Lakehouse', 'SAP BW/4HANA', 'Delta Lake']
  }
];

// 6. Education Data
const EDUCATION = [
  {
    degree: 'Master of Business Administration (MBA)',
    specialization: 'Business Analytics',
    institution: 'Chandigarh University',
    period: 'SEP 2026 – PRESENT',
    grade: 'Pursuing',
    highlight: 'Advanced business analytics, data-driven decision making, enterprise management strategies, and AI-powered business intelligence systems.'
  },
  {
    degree: 'Bachelor of Engineering (B.E.)',
    specialization: 'Computer Science and Engineering',
    institution: 'Rathinam Technical Campus, Coimbatore',
    period: '2021 – 2025',
    grade: 'CGPA: 7.5',
    highlight: 'Core CS algorithms, AI research, data systems, and capstone projects including CardioVision AI (published Indian patent & ICSIE\'25 research paper co-author).'
  },
  {
    degree: 'Higher Secondary (Class XII)',
    specialization: 'Science & Mathematics',
    institution: 'Grace Matric Higher Secondary School, Erode (TN Board)',
    period: '2019 – 2020',
    grade: '70%',
    highlight: 'Science stream with Physics, Chemistry & Mathematics — built the analytical foundation for data-driven engineering and AI systems.'
  },
  {
    degree: 'Secondary (Class X)',
    specialization: 'General Studies',
    institution: 'Grace Matric Higher Secondary School, Erode (TN Board)',
    period: '2017 – 2018',
    grade: '90%',
    highlight: 'Excelled in core academics with 90%, demonstrating early aptitude for mathematics, science and logical reasoning.'
  }
];

// 7. Certifications Data
const CERTIFICATIONS = [
  {
    title: 'Databricks Certified Associate Data Engineer',
    issuer: 'Databricks',
    category: 'Data Engineering',
    badge: 'Professional Certified',
    featured: true
  },
  {
    title: 'Google Data Analytics',
    issuer: 'Google',
    category: 'Data Analytics',
    badge: 'Google Certified',
    featured: true
  },
  {
    title: 'Data Modeling in Power BI',
    issuer: 'Microsoft',
    category: 'Data Visualization',
    badge: 'Microsoft Certified',
    featured: true
  },
  {
    title: 'SQL For Data Science',
    issuer: 'University of California',
    category: 'Data Science',
    badge: 'Coursera',
    featured: true
  },
  {
    title: 'Programming in Python',
    issuer: 'Meta',
    category: 'Programming',
    badge: 'Meta Certified',
    featured: false
  },
  {
    title: 'Prompt Engineering For ChatGPT',
    issuer: 'Great Learning',
    category: 'Generative AI',
    badge: 'Completed',
    featured: false
  },
  {
    title: 'Microsoft Office Advanced',
    issuer: 'Naan Mudhalvan (Govt. of Tamil Nadu)',
    category: 'Productivity Tools',
    badge: 'State Gov. TN',
    featured: false
  },
  {
    title: 'Claude 101',
    issuer: 'Anthropic',
    category: 'Generative AI',
    badge: 'Completed',
    featured: true
  }
];

// ==========================================
// PORTFOLIO LOADER (CYBERNETIC BOOT SEQUENCE)
// ==========================================

const PortfolioLoader = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('BOOTSTRAPPING KERNEL // SYSTEM_V1.0.0');

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => onComplete(), 350);
          return 100;
        }
        const jump = Math.floor(Math.random() * 8) + 3;
        const next = Math.min(prev + jump, 100);
        if (next < 25) setStatusText('BOOTSTRAPPING KERNEL // COIMBATORE [11.0168° N, 76.9558° E]');
        else if (next < 50) setStatusText('CALIBRATING DATA PIPELINES // APPLEXUS TECHNOLOGY');
        else if (next < 75) setStatusText('SYNCING PATENT REGISTRY // GOVT OF INDIA GAZETTE');
        else if (next < 95) setStatusText("MOUNTING RESEARCH PAPER // ICSIE'25 PROCEEDINGS");
        else setStatusText('SYSTEM ONLINE // ACCESS GRANTED');
        return next;
      });
    }, 45);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ') {
        setProgress(100);
        setStatusText('SYSTEM ONLINE // ACCESS GRANTED');
        setTimeout(onComplete, 120);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => { clearInterval(interval); window.removeEventListener('keydown', handleKeyDown); };
  }, [onComplete]);

  const handleSkip = () => {
    setProgress(100);
    setStatusText('SYSTEM ONLINE // ACCESS GRANTED');
    setTimeout(onComplete, 120);
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ y: '-100%', transition: { duration: 0.85, ease: [0.77, 0, 0.175, 1] } }}
      className="fixed inset-0 z-[9999] bg-black flex flex-col justify-between p-6 sm:p-12 md:p-16 select-none overflow-hidden font-mono"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(14,165,233,0.14)_0%,transparent_65%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-35 pointer-events-none" />

      <div className="relative z-10 flex justify-between items-center text-[10px] sm:text-xs text-white/40 tracking-widest uppercase">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#0ea5e9] animate-ping" />
          <span className="text-white font-bold tracking-wider">AI // OS</span>
          <span className="hidden sm:inline text-white/30">• [ 11.0168° N, 76.9558° E ]</span>
        </div>
        <button
          onClick={handleSkip}
          className="px-3 py-1 rounded bg-white/5 hover:bg-[#0ea5e9]/20 border border-white/10 hover:border-[#0ea5e9]/50 text-white/60 hover:text-white transition-all cursor-pointer text-[10px] flex items-center gap-1.5"
        >
          <span>SKIP INTRO</span>
          <span className="text-[#0ea5e9]">[ESC]</span>
        </button>
      </div>

      <div className="relative z-10 my-auto flex flex-col items-center justify-center text-center space-y-8">
        <div className="relative w-36 h-36 sm:w-44 sm:h-44 flex items-center justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 rounded-full border border-dashed border-[#0ea5e9]/40"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-2 rounded-full border-2 border-transparent border-t-[#0ea5e9] border-r-[#0ea5e9]/40 shadow-[0_0_20px_rgba(14,165,233,0.4)]"
          />
          <div className="absolute inset-4 rounded-full bg-[#0ea5e9]/5 animate-ping opacity-30" />
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-zinc-950/90 border border-white/20 flex flex-col items-center justify-center shadow-[0_0_30px_rgba(14,165,233,0.25)]">
            <span className="absolute top-1.5 left-1.5 text-[8px] text-[#0ea5e9] leading-none">┌</span>
            <span className="absolute top-1.5 right-1.5 text-[8px] text-[#0ea5e9] leading-none">┐</span>
            <span className="absolute bottom-1.5 left-1.5 text-[8px] text-[#0ea5e9] leading-none">└</span>
            <span className="absolute bottom-1.5 right-1.5 text-[8px] text-[#0ea5e9] leading-none">┘</span>
            <span className="text-xl sm:text-2xl font-black font-sans tracking-tight text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.6)]">
              A<span className="text-[#0ea5e9]">I</span>
            </span>
            <span className="text-[8px] tracking-[0.25em] text-[#0ea5e9] uppercase font-mono mt-0.5">
              DATA // 2025
            </span>
          </div>
        </div>

        <div className="space-y-4 w-full max-w-sm sm:max-w-md mx-auto">
          <div className="flex justify-between items-baseline px-1">
            <span className="text-[10px] uppercase tracking-widest text-[#0ea5e9] font-bold">SYSTEM INITIALIZING</span>
            <span className="text-4xl sm:text-5xl font-black font-mono tracking-tighter text-white drop-shadow-[0_0_25px_rgba(14,165,233,0.6)]">
              {progress.toString().padStart(3, '0')}<span className="text-base sm:text-lg text-[#0ea5e9] font-normal">%</span>
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-zinc-900 border border-white/10 p-0.5 overflow-hidden relative shadow-inner">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#0ea5e9] via-[#38bdf8] to-[#0ea5e9] shadow-[0_0_15px_rgba(14,165,233,0.8)] relative"
              style={{ width: `${progress}%` }}
              transition={{ ease: 'easeOut', duration: 0.1 }}
            >
              <div className="absolute right-0 top-0 bottom-0 w-3 bg-white blur-[2px] opacity-90" />
            </motion.div>
          </div>
          <div className="h-6 flex items-center justify-center">
            <motion.p
              key={statusText}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[11px] sm:text-xs text-white/70 tracking-widest uppercase truncate font-mono flex items-center gap-2"
            >
              <span className="text-[#0ea5e9] font-black">›</span>
              <span>{statusText}</span>
            </motion.p>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex flex-col sm:flex-row justify-between items-center gap-2 text-[9px] sm:text-[10px] text-white/40 tracking-wider">
        <div className="flex items-center gap-4">
          <span>PORTFOLIO_ID: AI_2025</span>
          <span className="hidden sm:inline">•</span>
          <span className="hidden sm:inline">APPLEXUS TECHNOLOGY</span>
          <span className="hidden sm:inline">•</span>
          <span className="hidden sm:inline">PATENT CO-INVENTOR</span>
        </div>
        <div className="flex items-center gap-2 text-[#0ea5e9]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#0ea5e9]" />
          <span>PRODUCTION READY</span>
        </div>
      </div>
    </motion.div>
  );
};

// ==========================================
// SUB-COMPONENTS
// ==========================================

const PhotoPanel = () => {
  const [imgError, setImgError] = useState(false);
  return (
    <div className="w-full h-full relative bg-zinc-950 flex items-center justify-center">
      {!imgError ? (
        <img
          src="/photo.jpg"
          alt="Ahamed Ismail"
          className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700"
          onError={() => setImgError(true)}
        />
      ) : (
        <div className="relative flex flex-col items-center justify-center gap-4">
          <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-3xl bg-gradient-to-br from-[#0ea5e9]/30 to-[#0ea5e9]/5 border-2 border-[#0ea5e9]/40 flex items-center justify-center shadow-[0_0_60px_rgba(14,165,233,0.3)]">
            <span className="text-5xl sm:text-7xl font-black text-white drop-shadow-[0_0_30px_rgba(14,165,233,0.8)]">
              A<span className="text-[#0ea5e9]">I</span>
            </span>
          </div>
          <p className="text-[10px] font-mono text-white/30 tracking-widest uppercase">// Place photo at public/photo.jpg</p>
        </div>
      )}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(14,165,233,0.06)_0%,transparent_70%)] pointer-events-none" />
    </div>
  );
};

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const toggleVisibility = () => setIsVisible(window.scrollY > 400);
    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-50 p-3 sm:p-3.5 rounded-xl bg-black/85 backdrop-blur-md border border-[#0ea5e9]/60 text-white shadow-[0_0_25px_rgba(14,165,233,0.4)] transition-all hover:bg-[#0ea5e9] hover:scale-110 active:scale-95 group cursor-pointer"
        >
          <ChevronRight className="w-5 h-5 -rotate-90 text-[#0ea5e9] group-hover:text-black transition-colors" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

const Nav = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Patent', href: '#patent', badge: 'Gazette' },
    { name: 'Research Paper', href: '#research', badge: "ICSIE'25" },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
      isScrolled
        ? 'py-3.5 px-4 sm:px-8 lg:px-12 bg-black/85 backdrop-blur-md border-b border-white/5'
        : 'py-4 sm:py-5 lg:py-8 px-4 sm:px-8 lg:px-12 bg-gradient-to-b from-black/90 via-black/40 to-transparent lg:bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-6 xl:gap-10">
        <a href="#" className="flex items-center gap-3 group shrink-0 mr-4 lg:mr-8 xl:mr-12">
          <span className="text-xl sm:text-2xl font-black uppercase tracking-tighter text-white group-hover:text-[#0ea5e9] transition-colors">
            AHAMED<span className="text-[#0ea5e9] font-light"> ISMAIL</span>
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#0ea5e9]/10 border border-[#0ea5e9]/30 text-[9px] font-mono tracking-wider text-[#0ea5e9] ml-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0ea5e9] animate-pulse" />
            DATA ENGINEER // APPLEXUS
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-5 xl:gap-7 shrink-0">
          <div className="flex items-center gap-3.5 xl:gap-5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative text-[10px] font-black uppercase tracking-[0.25em] text-white/60 hover:text-white transition-all underline-offset-8 hover:underline hover:text-[#0ea5e9] flex items-center gap-1"
              >
                {link.name}
                {link.badge && (
                  <span className="px-1.5 py-0.2 rounded bg-[#0ea5e9]/20 border border-[#0ea5e9]/40 text-[8px] text-[#0ea5e9] font-mono">
                    {link.badge}
                  </span>
                )}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-3 border-l border-white/10 pl-6">
            <a href="tel:+919952627831" className="p-2 rounded-lg text-white/50 hover:text-[#0ea5e9] hover:bg-white/5 transition-all" title="+91 9952627831">
              <Phone className="w-4 h-4" />
            </a>
            <a href="https://github.com/ahamedismail-official" className="p-2 rounded-lg text-white/50 hover:text-white hover:bg-white/5 transition-all" aria-label="GitHub">
              <Github className="w-4 h-4" />
            </a>
            <a href="https://www.linkedin.com/in/ahamed-ismail-709340283" className="p-2 rounded-lg text-white/50 hover:text-white hover:bg-white/5 transition-all" aria-label="LinkedIn">
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>

        <button
          className="lg:hidden text-white p-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Navigation"
        >
          {mobileMenuOpen ? <X className="w-6 h-6 text-[#0ea5e9]" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-0 left-0 right-0 min-h-screen bg-black/98 backdrop-blur-2xl z-50 p-8 flex flex-col justify-between"
          >
            <div className="flex justify-between items-center pb-4 border-b border-white/10">
              <span className="text-xl font-black uppercase text-white">AHAMED<span className="text-[#0ea5e9]">.</span>AI</span>
              <button className="text-white p-2" onClick={() => setMobileMenuOpen(false)} aria-label="Close menu">
                <X className="w-7 h-7" />
              </button>
            </div>
            <div className="flex flex-col space-y-4 py-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-2xl font-black uppercase tracking-tight text-white/80 hover:text-[#0ea5e9] transition-colors flex items-center justify-between"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span>{link.name}</span>
                  {link.badge && (
                    <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#0ea5e9]/20 text-[#0ea5e9]">{link.badge}</span>
                  )}
                </a>
              ))}
            </div>
            <div className="pt-6 border-t border-white/10 space-y-4">
              <p className="text-[10px] font-mono uppercase tracking-widest text-white/40">Connect Direct</p>
              <div className="flex items-center gap-4">
                <a href="tel:+919952627831" className="p-3 rounded-xl bg-zinc-900 border border-white/10 text-white hover:text-[#0ea5e9]"><Phone className="w-5 h-5" /></a>
                <a href="mailto:ahamedismail.official@gmail.com" className="p-3 rounded-xl bg-zinc-900 border border-white/10 text-white hover:text-[#0ea5e9]"><Mail className="w-5 h-5" /></a>
                <a href="https://github.com/ahamedismail-official" className="p-3 rounded-xl bg-zinc-900 border border-white/10 text-white hover:text-[#0ea5e9]" aria-label="GitHub"><Github className="w-5 h-5" /></a>
                <a href="https://www.linkedin.com/in/ahamed-ismail-709340283" className="p-3 rounded-xl bg-zinc-900 border border-white/10 text-white hover:text-[#0ea5e9]" aria-label="LinkedIn"><Linkedin className="w-5 h-5" /></a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// ==========================================
// MAIN APP COMPONENT
// ==========================================

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  const [isLoading, setIsLoading] = useState(true);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPatent, setCopiedPatent] = useState(false);
  const [activeProjectTab, setActiveProjectTab] = useState('All');

  useEffect(() => {
    document.body.style.overflow = isLoading ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isLoading]);

  const [isPatentPdfModalOpen, setIsPatentPdfModalOpen] = useState(false);
  const [isResearchPdfModalOpen, setIsResearchPdfModalOpen] = useState(false);
  const [isCertificateModalOpen, setIsCertificateModalOpen] = useState(false);

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText('ahamedismail.official@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const copyPatentToClipboard = () => {
    navigator.clipboard.writeText(PATENT_DETAILS.appNo);
    setCopiedPatent(true);
    setTimeout(() => setCopiedPatent(false), 2500);
  };

  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema)
  });

  const [submitStatus, setSubmitStatus] = useState<{
    status: 'idle' | 'success' | 'activation_needed' | 'fallback';
    message: string;
    mailToUrl?: string;
    whatsappUrl?: string;
    rawMessage?: string;
  }>({ status: 'idle', message: '' });
  const [copiedInquiry, setCopiedInquiry] = useState(false);

  const onSubmit = async (data: ContactForm) => {
    setSubmitStatus({ status: 'idle', message: '' });
    const emailSubject = encodeURIComponent(`Portfolio Inquiry from ${data.name}`);
    const emailBody = encodeURIComponent(`Hi Ahamed,\n\nMy name is ${data.name} (${data.email}).\n\n${data.message}\n\n---\nSent via Portfolio Contact Form`);
    const mailToUrl = `mailto:ahamedismail.official@gmail.com?subject=${emailSubject}&body=${emailBody}`;
    const whatsappText = encodeURIComponent(`Hi Ahamed, I am ${data.name} (${data.email}).\n\n${data.message}`);
    const whatsappUrl = `https://wa.me/919952627831?text=${whatsappText}`;
    const rawMessage = `From: ${data.name} <${data.email}>\nSubject: Portfolio Inquiry\n\n${data.message}`;

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 6000);
      const res = await fetch("https://formsubmit.co/ajax/ahamedismail.official@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          message: data.message,
          _subject: `New Portfolio Inquiry from ${data.name}`,
          _captcha: "false"
        }),
        signal: controller.signal
      });
      clearTimeout(timeoutId);
      const resJson = await res.json().catch(() => null);
      if (resJson && (resJson.success === "true" || resJson.success === true)) {
        setSubmitStatus({ status: 'success', message: 'Your inquiry has been transmitted successfully to Ahamed (ahamedismail.official@gmail.com)! I will respond promptly.' });
        reset();
        return;
      }
      if (resJson && typeof resJson.message === 'string' && resJson.message.toLowerCase().includes("activation")) {
        setSubmitStatus({ status: 'activation_needed', message: "Form activation is pending. FormSubmit has dispatched an activation email to ahamedismail.official@gmail.com. Check your Inbox or Spam folder and click 'Activate Form' once.", mailToUrl, whatsappUrl, rawMessage });
        return;
      }
    } catch { /* fall through */ }

    setSubmitStatus({ status: 'fallback', message: 'Network connection or browser ad-blocker prevented background delivery. Click below to send your pre-filled inquiry immediately via Email or WhatsApp!', mailToUrl, whatsappUrl, rawMessage });
  };

  const filteredProjects = activeProjectTab === 'All' ? PROJECTS : PROJECTS.filter(p => p.category === activeProjectTab);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <PortfolioLoader onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      <div className="relative min-h-screen bg-black text-white selection:bg-[#0ea5e9] selection:text-black overflow-x-hidden font-sans">
        <div className="fixed top-[-10%] left-[-10%] w-[550px] h-[550px] bg-[#0ea5e9]/12 rounded-full blur-[140px] pointer-events-none -z-10" />
        <div className="fixed bottom-[-10%] right-[-10%] w-[650px] h-[650px] bg-[#0ea5e9]/8 rounded-full blur-[160px] pointer-events-none -z-10" />
        <div className="fixed top-[45%] right-[-15%] w-[450px] h-[450px] bg-white/[0.02] rounded-full blur-[120px] pointer-events-none -z-10" />
        <div className="fixed inset-0 pointer-events-none -z-10 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-35" />

        <ScrollToTop />
        <motion.div className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#0ea5e9] via-[#38bdf8] to-[#0ea5e9] z-[110] origin-left shadow-[0_0_12px_rgba(14,165,233,0.7)]" style={{ scaleX }} />
        <Nav />

        <main className="relative z-10">
          {/* ========== 1. HERO SECTION ========== */}
          <section id="home" className="min-h-screen flex flex-col lg:flex-row relative">
            <div className="w-full lg:w-3/5 p-6 sm:p-10 md:p-16 lg:p-20 xl:p-28 flex flex-col justify-center min-h-[50vh] lg:min-h-screen pt-10 sm:pt-14 lg:pt-32">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="space-y-6 md:space-y-8"
              >
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#0ea5e9]/10 border border-[#0ea5e9]/30 text-[#0ea5e9] text-[10px] font-mono tracking-widest uppercase">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0ea5e9] opacity-80" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0ea5e9]" />
                  </span>
                  <span>DATA ENGINEER & ANALYST // PATENT CO-INVENTOR</span>
                </div>

                <h1 className="text-white text-4xl sm:text-6xl md:text-7xl lg:text-[90px] xl:text-[100px] leading-[0.93] font-black uppercase tracking-tighter">
                  Hi, I am <br />
                  <span className="text-[#0ea5e9] drop-shadow-[0_0_35px_rgba(14,165,233,0.3)]">
                    Ahamed Ismail.
                  </span>
                </h1>

                <p className="text-base sm:text-lg md:text-xl text-white/70 font-light max-w-2xl leading-relaxed">
                  Data Engineer & Data Analyst at <strong className="text-white font-semibold">Applexus Technology</strong>, published patent co-inventor, and national conference research author. Experienced in data pipelines, analytics systems, cloud data platforms, and Vision Transformers (ViT) for AI-powered medical diagnostics.
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {[
                    'Published Patent Co-Inventor',
                    'National Conference Research Author',
                    'Data Engineering & ETL',
                    'Vision Transformers (ViT) & PyTorch',
                    'Data Migration & Integration',
                    'B.E. Computer Science & Engineering'
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono tracking-wider px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-white/70 hover:border-[#0ea5e9]/50 hover:text-white transition-colors"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <a href="#patent" className="btn-ref-solid flex items-center justify-center gap-3 glow-on-hover px-8 py-4 rounded-xl cursor-pointer">
                    <Award className="w-4 h-4" />
                    View Published Patent
                  </a>
                  <a href="#research" className="btn-ref-outline flex items-center justify-center gap-3 py-4 px-8 rounded-xl cursor-pointer">
                    View Research Paper & Certificate
                    <BookOpen className="w-4 h-4" />
                  </a>
                </div>

                <div className="pt-6 md:pt-8 flex flex-wrap gap-8 sm:gap-12 border-t border-white/10 mt-4">
                  <div className="space-y-1">
                    <p className="text-[9px] font-mono uppercase tracking-[0.3em] text-white/40 flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5 text-[#0ea5e9]" /> Current Role
                    </p>
                    <p className="text-xs sm:text-sm font-bold uppercase underline underline-offset-4 decoration-[#0ea5e9]/50">
                      Data Engineer @ Applexus Technology
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[9px] font-mono uppercase tracking-[0.3em] text-white/40 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#0ea5e9]" /> Base Location
                    </p>
                    <p className="text-xs sm:text-sm font-bold uppercase underline underline-offset-4 decoration-[#0ea5e9]/50">
                      Coimbatore & Chennai, IN
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[9px] font-mono uppercase tracking-[0.3em] text-white/40 flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#0ea5e9]" /> Credentials
                    </p>
                    <p className="text-xs sm:text-sm font-bold uppercase underline underline-offset-4 decoration-[#0ea5e9]/50">
                      B.E. (CSE) • Patent Co-Inventor
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Hero Right: Profile Photo Panel */}
            <div className="w-full lg:w-2/5 h-[50vh] sm:h-[60vh] lg:h-screen lg:sticky lg:top-0 order-first lg:order-last bg-zinc-950 overflow-hidden group border-b lg:border-l border-white/10 relative">
              <div className="hidden lg:flex absolute top-6 left-6 z-20 pointer-events-none font-mono text-[9px] text-white/50 tracking-widest items-center gap-1">
                <span className="text-[#0ea5e9] font-bold">+</span> CAM_01 // AHAMED_ISMAIL
              </div>
              <div className="hidden lg:block absolute top-6 right-6 z-20 pointer-events-none font-mono text-[9px] text-[#0ea5e9] tracking-widest border border-[#0ea5e9]/40 bg-black/60 backdrop-blur px-2.5 py-1 rounded">
                DATA_ENGINEER // APPLEXUS
              </div>
              <div className="hidden lg:block absolute bottom-6 left-6 z-20 pointer-events-none font-mono text-[9px] text-white/50 tracking-widest">
                [ 11.0168° N, 76.9558° E ] // COIMBATORE
              </div>
              <div className="lg:hidden absolute bottom-0 left-0 right-0 z-20 px-4 py-3 bg-gradient-to-t from-black via-black/85 to-transparent flex items-center justify-between font-mono text-[9px] tracking-wider pointer-events-none border-b border-white/5">
                <div className="flex items-center gap-2 text-white/70">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0ea5e9] opacity-80" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0ea5e9]" />
                  </span>
                  <span className="text-white/90 font-bold">+ CAM_01</span>
                  <span className="text-white/30">//</span>
                  <span className="text-[#0ea5e9] font-bold">CBE</span>
                </div>
                <div className="text-[#0ea5e9] border border-[#0ea5e9]/50 bg-black/80 backdrop-blur px-2.5 py-1 rounded text-[8px] tracking-widest font-bold shadow-[0_0_12px_rgba(14,165,233,0.25)]">
                  DATA_ENGINEER // APPLEXUS
                </div>
              </div>

              {/* Profile Photo */}
              <PhotoPanel />
              <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-l from-black/80 via-transparent to-transparent pointer-events-none" />
            </div>
          </section>

          {/* ========== 2. PATENT SECTION ========== */}
          <section id="patent" className="py-24 sm:py-32 px-4 sm:px-8 md:px-12 lg:px-20 border-b border-white/10 relative bg-zinc-950/80">
            <div className="max-w-7xl mx-auto space-y-16">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-white/10 pb-8">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0ea5e9]/15 border border-[#0ea5e9]/40 text-[#0ea5e9] text-xs font-mono tracking-widest uppercase">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    THE PATENT OFFICE // GOVERNMENT OF INDIA
                  </div>
                  <h2 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tighter text-white">
                    Published Patent
                  </h2>
                  <p className="text-sm font-mono text-white/50 tracking-wider">
                    OFFICIAL GAZETTE PUBLICATION • SECTION 11A, THE PATENTS ACT
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={copyPatentToClipboard}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-[#0ea5e9]/20 border border-white/15 hover:border-[#0ea5e9]/50 text-xs font-mono transition-all cursor-pointer"
                  >
                    {copiedPatent ? (
                      <><Check className="w-4 h-4 text-[#0ea5e9]" /><span className="text-[#0ea5e9] font-bold">Copied: {PATENT_DETAILS.appNo}</span></>
                    ) : (
                      <><Copy className="w-4 h-4 text-white/60" /><span>App No: <strong>{PATENT_DETAILS.appNo}</strong></span></>
                    )}
                  </button>
                  <span className="px-4 py-2.5 rounded-xl bg-[#0ea5e9]/20 border border-[#0ea5e9]/50 text-xs font-mono font-bold text-[#0ea5e9]">
                    Published: {PATENT_DETAILS.publishedDate}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-6 space-y-6">
                  <div className="space-y-3">
                    <span className="text-xs font-mono uppercase text-[#0ea5e9] tracking-widest">Title of Invention</span>
                    <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white leading-tight">{PATENT_DETAILS.title}</h3>
                    <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-white/60 pt-1">
                      <span><strong>Role:</strong> Co-Inventor</span>
                      <span>•</span>
                      <span><strong>Authority:</strong> Indian Patent Office</span>
                      <span>•</span>
                      <span><strong>Application:</strong> {PATENT_DETAILS.appNo}</span>
                    </div>
                  </div>
                  <div className="space-y-4 text-sm sm:text-base text-white/70 leading-relaxed font-light bg-black/60 p-6 sm:p-8 rounded-2xl border border-white/10">
                    <p>{PATENT_DETAILS.summary}</p>
                    <p>Published in the official Patent Office Journal, Government of India. The architecture combines convolutional neural features and Vision Transformers (ViT) to deliver automated, radiologist-level angiogram blockage detection.</p>
                  </div>
                  <div className="space-y-3">
                    <h4 className="text-xs font-mono uppercase tracking-widest text-white/40">// KEY PATENT CLAIMS & INNOVATIONS</h4>
                    <div className="grid grid-cols-1 gap-3">
                      {PATENT_DETAILS.keyInnovations.map((item, idx) => (
                        <div key={idx} className="p-4 rounded-xl bg-zinc-950 border border-white/10 space-y-1">
                          <p className="text-xs font-bold text-[#0ea5e9] font-mono">{item.title}</p>
                          <p className="text-xs text-white/70 font-light">{item.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a href={PATENT_DETAILS.pdfUrl} className="btn-ref-solid inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-mono cursor-pointer">
                      <ExternalLink className="w-4 h-4" />Open Gazette PDF
                    </a>
                    <a href={PATENT_DETAILS.pdfUrl} download="Patent_Journal_Published_Ahamed_Ismail.pdf" className="btn-ref-outline inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-mono cursor-pointer">
                      <Download className="w-4 h-4" />Download Gazette PDF
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-3">
                  <div className="flex justify-between items-center text-xs font-mono text-white/50 px-1">
                    <span className="flex items-center gap-1.5 text-[#0ea5e9]">
                      <FileText className="w-3.5 h-3.5" />OFFICIAL PATENT JOURNAL DOCUMENT
                    </span>
                    <button onClick={() => setIsPatentPdfModalOpen(true)} className="flex items-center gap-1 text-white hover:text-[#0ea5e9] transition-colors cursor-pointer">
                      <Maximize2 className="w-3.5 h-3.5" /><span>Fullscreen</span>
                    </button>
                  </div>
                  <div className="relative rounded-2xl bg-zinc-950 border-2 border-[#0ea5e9]/40 shadow-[0_0_40px_rgba(14,165,233,0.15)] overflow-hidden h-[540px] flex flex-col">
                    <div className="px-4 py-3 bg-black/90 border-b border-white/10 flex items-center justify-between text-xs font-mono">
                      <div className="flex items-center gap-2 text-white/70">
                        <span className="w-2 h-2 rounded-full bg-[#0ea5e9]" />
                        <span className="truncate max-w-[200px] sm:max-w-xs">{PATENT_DETAILS.originalFilename}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <a href={PATENT_DETAILS.pdfUrl} className="p-1.5 rounded hover:bg-white/10 text-white/70 hover:text-white" title="Open PDF">
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                        <button onClick={() => setIsPatentPdfModalOpen(true)} className="p-1.5 rounded hover:bg-white/10 text-white/70 hover:text-white cursor-pointer">
                          <Maximize2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <div className="relative flex-1 bg-zinc-900 w-full h-full">
                      <iframe src={`${PATENT_DETAILS.pdfUrl}#toolbar=1&navpanes=0`} title="Official Indian Patent Journal" className="w-full h-full border-0" />
                    </div>
                    <div className="p-3 bg-black/90 border-t border-white/10 text-center flex sm:hidden justify-between items-center text-xs font-mono">
                      <span className="text-white/60">Official Gazette PDF</span>
                      <a href={PATENT_DETAILS.pdfUrl} className="text-[#0ea5e9] font-bold underline">Open PDF</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ========== 3. RESEARCH PAPER SECTION ========== */}
          <section id="research" className="py-24 sm:py-32 px-4 sm:px-8 md:px-12 lg:px-20 border-b border-white/10 bg-black relative">
            <div className="max-w-7xl mx-auto space-y-16">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-white/10 pb-8">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0ea5e9]/15 border border-[#0ea5e9]/40 text-[#0ea5e9] text-xs font-mono tracking-widest uppercase">
                    <BookOpen className="w-3.5 h-3.5" />SCIENTIFIC RESEARCH & CONFERENCE PUBLICATION
                  </div>
                  <h2 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tighter text-white">Research Presentation</h2>
                  <p className="text-sm font-mono text-white/50 tracking-wider">NATIONAL CONFERENCE PROCEEDINGS // ISBN: {RESEARCH_DETAILS.isbn}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-4 py-2 rounded-xl bg-white/5 border border-white/15 text-xs font-mono text-white/80">Conference: <strong>ICSIE'25</strong></span>
                  <span className="px-4 py-2 rounded-xl bg-[#0ea5e9]/20 border border-[#0ea5e9]/50 text-xs font-mono font-bold text-[#0ea5e9]">Date: {RESEARCH_DETAILS.presentationDate}</span>
                </div>
              </div>

              <div className="p-6 sm:p-10 rounded-2xl bg-zinc-950 border border-white/10 space-y-6">
                <div className="space-y-2">
                  <span className="text-xs font-mono uppercase text-[#0ea5e9] tracking-widest">Published Paper Title</span>
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-white">{RESEARCH_DETAILS.paperTitle}</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-2 text-xs font-mono">
                  {[
                    { label: 'Conference', val: RESEARCH_DETAILS.conferenceName },
                    { label: 'Organised By', val: RESEARCH_DETAILS.organizer },
                    { label: 'Proceedings ISBN', val: RESEARCH_DETAILS.isbn },
                    { label: 'Department', val: RESEARCH_DETAILS.institution },
                  ].map((item, i) => (
                    <div key={i} className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                      <p className="text-white/40 uppercase">{item.label}</p>
                      <p className={`font-bold ${item.label === 'Proceedings ISBN' ? 'text-[#0ea5e9] text-sm' : 'text-white'}`}>{item.val}</p>
                    </div>
                  ))}
                </div>
                <div className="pt-2 border-t border-white/10 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono text-white/40 mr-2">Authors:</span>
                  {RESEARCH_DETAILS.authors.map((author, aIdx) => (
                    <span key={aIdx} className={`text-xs font-mono px-3 py-1 rounded-lg border ${author.includes('Ahamed') ? 'bg-[#0ea5e9]/20 border-[#0ea5e9]/60 text-white font-bold' : 'bg-white/[0.03] border-white/10 text-white/60'}`}>
                      {author}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-6 space-y-4">
                  <div className="flex justify-between items-center text-xs font-mono text-white/50 px-1">
                    <span className="flex items-center gap-1.5 text-[#0ea5e9]"><Award className="w-3.5 h-3.5" />PRESENTATION CERTIFICATE // ICSIE'25</span>
                    <button onClick={() => setIsCertificateModalOpen(true)} className="flex items-center gap-1 text-white hover:text-[#0ea5e9] transition-colors cursor-pointer">
                      <Maximize2 className="w-3.5 h-3.5" /><span>Expand</span>
                    </button>
                  </div>
                  <div className="relative group rounded-2xl bg-zinc-950 border-2 border-[#0ea5e9]/40 p-4 shadow-[0_0_40px_rgba(14,165,233,0.15)] hover:border-[#0ea5e9] transition-all overflow-hidden cursor-pointer" onClick={() => setIsCertificateModalOpen(true)}>
                    <div className="relative aspect-[1492/1054] w-full rounded-xl overflow-hidden bg-black flex items-center justify-center">
                      <img src={RESEARCH_DETAILS.certificateImgUrl} alt="National Conference Certificate of Presentation" className="w-full h-full object-contain rounded-lg group-hover:scale-[1.02] transition-transform duration-500" />
                      <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="px-4 py-2 rounded-xl bg-black/80 backdrop-blur border border-white/20 text-xs font-mono text-[#0ea5e9] flex items-center gap-2">
                          <Maximize2 className="w-4 h-4" />Click to Enlarge Certificate
                        </span>
                      </div>
                    </div>
                    <div className="pt-3 flex justify-between items-center text-xs font-mono text-white/50">
                      <span>Organized by Karpagam Academy of Higher Education</span>
                      <span className="text-[#0ea5e9] font-bold">21 March 2025</span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-4">
                  <div className="flex justify-between items-center text-xs font-mono text-white/50 px-1">
                    <span className="flex items-center gap-1.5 text-[#0ea5e9]"><FileText className="w-3.5 h-3.5" />CONFERENCE RESEARCH PAPER (MANUSCRIPT)</span>
                    <button onClick={() => setIsResearchPdfModalOpen(true)} className="flex items-center gap-1 text-white hover:text-[#0ea5e9] transition-colors cursor-pointer">
                      <Maximize2 className="w-3.5 h-3.5" /><span>Fullscreen</span>
                    </button>
                  </div>
                  <div className="relative rounded-2xl bg-zinc-950 border-2 border-[#0ea5e9]/40 shadow-[0_0_40px_rgba(14,165,233,0.15)] overflow-hidden h-[420px] sm:h-[460px] flex flex-col">
                    <div className="px-4 py-3 bg-black/90 border-b border-white/10 flex items-center justify-between text-xs font-mono">
                      <div className="flex items-center gap-2 text-white/70">
                        <span className="w-2 h-2 rounded-full bg-[#0ea5e9]" />
                        <span className="truncate max-w-[200px] sm:max-w-xs">CardioVision_Research_Paper.pdf</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <a href={RESEARCH_DETAILS.paperPdfUrl} className="p-1.5 rounded hover:bg-white/10 text-white/70 hover:text-white"><ExternalLink className="w-3.5 h-3.5" /></a>
                        <button onClick={() => setIsResearchPdfModalOpen(true)} className="p-1.5 rounded hover:bg-white/10 text-white/70 hover:text-white cursor-pointer"><Maximize2 className="w-3.5 h-3.5" /></button>
                      </div>
                    </div>
                    <div className="relative flex-1 bg-zinc-900 w-full h-full">
                      <iframe src={`${RESEARCH_DETAILS.paperPdfUrl}#toolbar=1&navpanes=0`} title="CardioVision Research Paper" className="w-full h-full border-0" />
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <a href={RESEARCH_DETAILS.paperPdfUrl} className="btn-ref-solid inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono cursor-pointer">
                      <ExternalLink className="w-4 h-4" />Read Full Paper
                    </a>
                    <a href={RESEARCH_DETAILS.paperPdfUrl} download="CardioVision_Research_Paper_Ahamed_Ismail.pdf" className="btn-ref-outline inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono cursor-pointer">
                      <Download className="w-4 h-4" />Download Paper
                    </a>
                  </div>
                </div>
              </div>

              {/* Architecture */}
              <div className="p-6 sm:p-10 rounded-2xl bg-zinc-950/80 border border-white/10 space-y-6">
                <div className="space-y-1">
                  <span className="text-xs font-mono text-[#0ea5e9] uppercase tracking-wider">System Architecture & Deep Learning Specifications</span>
                  <h4 className="text-xl sm:text-2xl font-black uppercase text-white">CardioVision AI Technical Architecture (Vision Transformers)</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
                  {[
                    { icon: Brain, title: 'AI Model Layer (ViT)', text: RESEARCH_DETAILS.architecture.specs, sub: 'Fine-tuned Vision Transformer architecture with patch segmentation, multi-head self-attention, and arterial stenosis severity ranking.' },
                    { icon: Terminal, title: 'Backend Layer (Flask API)', text: RESEARCH_DETAILS.architecture.backend, sub: 'Handles asynchronous image preprocessing (224x224 resize, normalization), model inference orchestration, and hospital routing.' },
                    { icon: Layers, title: 'Frontend & UI Layer', text: RESEARCH_DETAILS.architecture.frontend, sub: 'Drag-and-drop angiogram scanner UI, confidence scoring badges, and location-based cardiovascular hospital recommendations.' },
                  ].map((item, i) => {
                    const Icon = item.icon;
                    return (
                      <div key={i} className="p-5 rounded-xl bg-black border border-white/10 space-y-2">
                        <div className="flex items-center gap-2 text-[#0ea5e9] font-bold"><Icon className="w-4 h-4" /><span>{item.title}</span></div>
                        <p className="text-white/70 leading-relaxed font-light">{item.text}</p>
                        <p className="text-white/50 text-[11px] pt-1">{item.sub}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* ========== 4. EXPERIENCE SECTION ========== */}
          <section id="experience" className="py-24 sm:py-32 px-4 sm:px-8 md:px-12 lg:px-20 border-b border-white/10">
            <div className="max-w-7xl mx-auto space-y-16">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div className="space-y-2">
                  <p className="text-xs font-black uppercase tracking-widest text-[#0ea5e9] flex items-center gap-2"><Briefcase className="w-4 h-4" />04 / Career Journey</p>
                  <h2 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tighter text-white">Professional Experience</h2>
                </div>
                <p className="text-xs font-mono text-white/40 max-w-xs">// DATA ENGINEERING & ANALYTICS EXPERTISE</p>
              </div>
              <div className="space-y-8 relative before:absolute before:inset-0 before:left-3 md:before:left-8 before:w-0.5 before:bg-white/10">
                {EXPERIENCES.map((exp, index) => (
                  <div key={index} className="relative pl-10 md:pl-20 group">
                    <div className="absolute left-1.5 md:left-6.5 top-2 w-3.5 h-3.5 rounded-full bg-black border-2 border-[#0ea5e9] group-hover:bg-[#0ea5e9] group-hover:scale-125 transition-all shadow-[0_0_12px_rgba(14,165,233,0.5)]" />
                    <div className="p-6 sm:p-10 rounded-2xl bg-zinc-950/90 border border-white/10 hover:border-[#0ea5e9]/40 transition-all duration-300 space-y-6">
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/10 pb-6">
                        <div>
                          <div className="flex items-center gap-3">
                            <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white group-hover:text-[#0ea5e9] transition-colors">{exp.role}</h3>
                            <span className="px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/10 text-[9px] font-mono text-white/60">{exp.type}</span>
                          </div>
                          <p className="text-base sm:text-lg font-bold text-white/80 mt-1">{exp.company} <span className="text-white/40 font-normal">• {exp.location}</span></p>
                        </div>
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.03] border border-white/10 text-xs font-mono text-[#0ea5e9]">
                          <Calendar className="w-3.5 h-3.5" />{exp.period}
                        </div>
                      </div>
                      <ul className="space-y-3 text-sm sm:text-base text-white/70 font-light leading-relaxed">
                        {exp.description.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-3"><span className="text-[#0ea5e9] font-bold mt-1">▹</span><span>{item}</span></li>
                        ))}
                      </ul>
                      <div className="pt-2 flex flex-wrap gap-2">
                        {exp.tech.map((t) => (
                          <span key={t} className="text-[10px] font-mono px-3 py-1 rounded-md bg-white/[0.02] border border-white/10 text-white/50">{t}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ========== 5. PROJECTS SECTION ========== */}
          <section id="projects" className="py-24 sm:py-32 px-4 sm:px-8 md:px-12 lg:px-20 border-b border-white/10">
            <div className="max-w-7xl mx-auto space-y-16">
              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8">
                <div className="space-y-2">
                  <p className="text-xs font-black uppercase tracking-widest text-[#0ea5e9] flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#0ea5e9]" />05 / Engineered Solutions</p>
                  <h2 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tighter text-white">Featured Projects</h2>
                </div>
                <div className="flex flex-wrap items-center gap-2 bg-zinc-950 p-1.5 rounded-2xl border border-white/10">
                  {['All', 'AI & Computer Vision'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveProjectTab(tab)}
                      className={`px-4 py-2 rounded-xl text-xs font-mono transition-all cursor-pointer ${activeProjectTab === tab ? 'bg-[#0ea5e9] text-black font-bold shadow-[0_0_15px_rgba(14,165,233,0.4)]' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
                {filteredProjects.map((project) => (
                  <motion.div
                    key={project.id}
                    layout
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.3 }}
                    className={`p-6 sm:p-10 md:p-12 transition-all duration-300 bg-zinc-950/90 border ${project.highlight ? 'border-[#0ea5e9]/40 hover:border-[#0ea5e9] shadow-[0_0_35px_rgba(14,165,233,0.12)]' : 'border-white/10 hover:border-[#0ea5e9]/50'} rounded-2xl group flex flex-col justify-between relative overflow-hidden shadow-2xl`}
                  >
                    <span className="absolute top-6 right-8 text-7xl sm:text-8xl font-black font-mono text-white/[0.03] group-hover:text-[#0ea5e9]/10 transition-colors pointer-events-none select-none">{project.number}</span>
                    <div className="space-y-6 relative z-10">
                      <div className="flex justify-between items-start">
                        <div className="transition-transform group-hover:scale-110">
                          <div className="w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center rounded-xl shadow-2xl relative overflow-hidden border border-white/10" style={{ backgroundColor: project.logoBg }}>
                            <span className="text-black font-black text-2xl relative z-10">{project.logo}</span>
                          </div>
                        </div>
                        <div className="text-right space-y-1">
                          <span className="text-[10px] font-mono text-white/40 uppercase bg-white/[0.03] px-3 py-1 rounded border border-white/5 inline-block">{project.role}</span>
                          <p className="text-[10px] font-mono text-white/30">{project.timeline}</p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[10px] font-mono text-[#0ea5e9] uppercase tracking-wider">// {project.category}</span>
                          {project.liveUrl && (
                            <span className="px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-500/40 text-[9px] font-mono text-emerald-400 font-bold flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />LIVE DEPLOYMENT
                            </span>
                          )}
                          {project.githubUrl && !project.liveUrl && (
                            <span className="px-2 py-0.5 rounded bg-[#0ea5e9]/20 border border-[#0ea5e9]/40 text-[9px] font-mono text-[#0ea5e9] font-bold flex items-center gap-1.5">
                              <Github className="w-3 h-3" />GITHUB REPO
                            </span>
                          )}
                          {project.patentLinked && <span className="px-2 py-0.5 rounded bg-[#0ea5e9]/20 border border-[#0ea5e9]/40 text-[9px] font-mono text-[#0ea5e9]">PATENTED</span>}
                          {project.researchLinked && <span className="px-2 py-0.5 rounded bg-blue-500/20 border border-blue-500/40 text-[9px] font-mono text-blue-400">ICSIE'25 PAPER</span>}
                        </div>
                        <h3 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-white group-hover:text-[#0ea5e9] transition-colors">{project.title}</h3>
                      </div>

                      <div className="space-y-3 text-xs sm:text-sm">
                        <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
                          <p className="text-[9px] font-mono uppercase text-red-400/80 mb-1">Challenge / Problem</p>
                          <p className="text-white/60 font-light leading-relaxed">{project.problem}</p>
                        </div>
                        <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
                          <p className="text-[9px] font-mono uppercase text-[#0ea5e9] mb-1">Architecture / Solution</p>
                          <p className="text-white/80 font-light leading-relaxed">{project.solution}</p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 pt-1">
                        {project.tech.map((t) => (
                          <span key={t} className="text-[10px] font-mono uppercase border border-white/10 px-2.5 py-1 rounded text-white/50 group-hover:border-white/20 hover:!border-[#0ea5e9] hover:!text-[#0ea5e9] transition-colors">{t}</span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-8 relative z-10 space-y-3">
                      {project.liveUrl && (
                        <motion.a
                          href={project.liveUrl}
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                          className="group/btn relative inline-flex items-center justify-between gap-4 w-full sm:w-auto px-7 py-4 rounded-xl bg-gradient-to-r from-[#0ea5e9] via-[#749633] to-[#0ea5e9] text-white font-black text-xs uppercase tracking-widest border border-[#a8cf4e]/60 shadow-[0_0_20px_rgba(14,165,233,0.45)] hover:shadow-[0_0_40px_rgba(14,165,233,0.85)] transition-all duration-300 overflow-hidden animate-attention-pulse cursor-pointer"
                        >
                          <div className="absolute inset-0 w-2/3 h-full bg-gradient-to-r from-transparent via-white/35 to-transparent pointer-events-none animate-shimmer-sweep" />
                          <span className="relative flex items-center gap-3 z-10">
                            <span className="relative flex h-3 w-3"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-85" /><span className="relative inline-flex rounded-full h-3 w-3 bg-white" /></span>
                            <span className="tracking-[0.2em]">LIVE PREVIEW AVAILABLE</span>
                          </span>
                          <span className="relative z-10 flex items-center justify-center w-7 h-7 rounded-lg bg-black/25 border border-white/20">
                            <ExternalLink className="w-4 h-4 text-white" />
                          </span>
                        </motion.a>
                      )}
                      {project.githubUrl && (
                        <motion.a
                          href={project.githubUrl}
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                          className="group/btn relative inline-flex items-center justify-between gap-4 w-full sm:w-auto px-7 py-4 rounded-xl bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 text-white font-black text-xs uppercase tracking-widest border border-[#0ea5e9]/60 shadow-[0_0_20px_rgba(14,165,233,0.3)] hover:shadow-[0_0_35px_rgba(14,165,233,0.7)] hover:border-[#0ea5e9] transition-all duration-300 overflow-hidden cursor-pointer"
                        >
                          <div className="absolute inset-0 w-2/3 h-full bg-gradient-to-r from-transparent via-[#0ea5e9]/20 to-transparent pointer-events-none animate-shimmer-sweep" />
                          <span className="relative flex items-center gap-3 z-10">
                            <Github className="w-4 h-4 text-[#0ea5e9]" />
                            <span className="text-white group-hover/btn:text-[#0ea5e9] transition-colors">VIEW GITHUB REPOSITORY</span>
                          </span>
                          <span className="relative z-10 flex items-center justify-center w-7 h-7 rounded-lg bg-black/40 border border-white/20">
                            <ExternalLink className="w-4 h-4 text-white" />
                          </span>
                        </motion.a>
                      )}
                      {project.patentLinked && (
                        <div className="flex flex-wrap gap-2 pt-1">
                          <a href="#patent" className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0ea5e9]/15 hover:bg-[#0ea5e9]/30 border border-[#0ea5e9]/40 text-xs font-mono text-[#0ea5e9] transition-colors">
                            <Award className="w-3.5 h-3.5" /><span>View Indian Patent</span>
                          </a>
                          <a href="#research" className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-mono text-white/80 transition-colors">
                            <BookOpen className="w-3.5 h-3.5 text-[#0ea5e9]" /><span>Read Research Paper</span>
                          </a>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* ========== 6. SKILLS SECTION ========== */}
          <section id="skills" className="py-24 sm:py-32 px-4 sm:px-8 md:px-12 lg:px-20 border-b border-white/10 bg-zinc-950/60">
            <div className="max-w-7xl mx-auto space-y-16">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div className="space-y-2">
                  <p className="text-xs font-black uppercase tracking-widest text-[#0ea5e9] flex items-center gap-2"><Code2 className="w-4 h-4" />06 / Technical Capabilities</p>
                  <h2 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tighter text-white">Skills & Tooling</h2>
                </div>
                <p className="text-xs font-mono text-white/40 max-w-xs">// DATA ENGINEERING, ANALYTICS & AI/ML STACK</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {SKILL_GROUPS.map((group, idx) => {
                  const Icon = group.icon;
                  return (
                    <div key={idx} className="p-6 sm:p-8 rounded-2xl bg-black/80 border border-white/10 hover:border-[#0ea5e9]/40 transition-all space-y-5 group">
                      <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                        <div className="p-2.5 rounded-xl bg-[#0ea5e9]/10 text-[#0ea5e9] group-hover:scale-110 transition-transform"><Icon className="w-5 h-5" /></div>
                        <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">{group.category}</h3>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {group.items.map((skill) => (
                          <span key={skill} className="text-[11px] font-mono px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/10 text-white/70 hover:border-[#0ea5e9] hover:text-[#0ea5e9] hover:bg-[#0ea5e9]/5 transition-all">{skill}</span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* ========== 7. EDUCATION & CERTIFICATIONS SECTION ========== */}
          <section id="education" className="py-24 sm:py-32 px-4 sm:px-8 md:px-12 lg:px-20 border-b border-white/10">
            <div className="max-w-7xl mx-auto space-y-20">
              <div className="space-y-12">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                  <div className="space-y-2">
                    <p className="text-xs font-black uppercase tracking-widest text-[#0ea5e9] flex items-center gap-2"><GraduationCap className="w-4 h-4" />07 / Academic Pedigree</p>
                    <h2 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tighter text-white">Education</h2>
                  </div>
                  <p className="text-xs font-mono text-white/40">// DEGREES & FORMAL ACCREDITATIONS</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {EDUCATION.map((edu, idx) => (
                    <div key={idx} className="p-6 sm:p-8 rounded-2xl bg-zinc-950/80 border border-white/10 hover:border-[#0ea5e9]/40 transition-all space-y-4">
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <span className="text-[9px] font-mono uppercase tracking-widest text-[#0ea5e9] bg-[#0ea5e9]/10 px-2.5 py-1 rounded">{edu.period}</span>
                          <h3 className="text-xl sm:text-2xl font-black uppercase text-white mt-2">{edu.degree}</h3>
                          <p className="text-sm font-semibold text-white/80">{edu.specialization}</p>
                        </div>
                        <span className="text-xs font-mono font-bold text-white/90 bg-white/5 border border-white/10 px-3 py-1 rounded-lg shrink-0">{edu.grade}</span>
                      </div>
                      <p className="text-xs font-mono text-white/50">{edu.institution}</p>
                      <p className="text-xs sm:text-sm text-white/70 font-light pt-2 border-t border-white/5">{edu.highlight}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-12 pt-8 border-t border-white/10">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                  <div className="space-y-2">
                    <p className="text-xs font-black uppercase tracking-widest text-[#0ea5e9] flex items-center gap-2"><Award className="w-4 h-4" />08 / Industry Verified</p>
                    <h3 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter text-white">Certifications</h3>
                  </div>
                  <p className="text-xs font-mono text-white/40">// GOOGLE, DEEPLEARNING.AI & MORE</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {CERTIFICATIONS.map((cert, idx) => (
                    <div key={idx} className={`p-6 rounded-2xl border transition-all space-y-4 ${cert.featured ? 'bg-gradient-to-br from-zinc-950 to-black border-[#0ea5e9]/40 hover:border-[#0ea5e9]' : 'bg-zinc-950/60 border-white/10 hover:border-white/20'}`}>
                      <div className="flex justify-between items-center">
                        <span className="text-[9px] font-mono uppercase text-[#0ea5e9] tracking-wider">{cert.category}</span>
                        <span className="px-2 py-0.5 rounded text-[8px] font-mono bg-white/5 border border-white/10 text-white/60">{cert.badge}</span>
                      </div>
                      <h4 className="text-base sm:text-lg font-bold text-white leading-snug">{cert.title}</h4>
                      <p className="text-xs font-mono text-white/50 pt-2 border-t border-white/5 flex items-center gap-2">
                        <Award className="w-3.5 h-3.5 text-[#0ea5e9]" />{cert.issuer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ========== 8. ABOUT SECTION ========== */}
          <section id="about" className="py-24 sm:py-32 px-4 sm:px-8 md:px-12 lg:px-20 border-b border-white/10 bg-zinc-950/80">
            <div className="max-w-7xl mx-auto space-y-16">
              <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                <div className="space-y-6">
                  <p className="text-xs font-black uppercase tracking-widest text-[#0ea5e9] flex items-center gap-2"><Terminal className="w-4 h-4" />09 / Engineering Philosophy</p>
                  <h2 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tighter italic leading-none">The <br /> Data <br /> Mindset</h2>
                  <div className="space-y-4 text-base sm:text-lg text-white/70 font-light leading-relaxed">
                    <p>Data Engineer & Data Analyst at Applexus Technology, published Indian patent co-inventor, and national conference research author with verified expertise across data systems and artificial intelligence.</p>
                    <p>From engineering robust data pipelines, orchestrating large-scale data migrations and integrations to designing Vision Transformers (ViT) for cardiac diagnostic imaging — I transform raw data into actionable intelligence and production-grade AI systems.</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { label: 'Published Patent', val: 'Cardio Vision AI (Govt. of India)', icon: Award },
                    { label: 'Conference Paper', val: "ICSIE'25 Proceedings (ISBN)", icon: BookOpen },
                    { label: 'Current Role', val: 'Data Engineer @ Applexus Technology', icon: Briefcase },
                    { label: 'Education', val: 'B.E. (CSE) • Rathinam Technical Campus', icon: GraduationCap }
                  ].map((stat, sIdx) => {
                    const Icon = stat.icon;
                    return (
                      <div key={sIdx} className="bg-black p-6 sm:p-8 rounded-2xl border border-white/10 hover:border-[#0ea5e9]/40 transition-all space-y-3">
                        <div className="flex justify-between items-center">
                          <p className="text-[10px] font-mono uppercase tracking-widest text-[#0ea5e9]">{stat.label}</p>
                          <Icon className="w-4 h-4 text-white/40" />
                        </div>
                        <p className="text-lg font-black uppercase tracking-tight text-white">{stat.val}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* ========== 9. CONTACT SECTION ========== */}
          <section id="contact" className="py-24 sm:py-32 px-4 sm:px-8 md:px-12 lg:px-20 bg-black relative">
            <div className="max-w-7xl mx-auto flex flex-col items-center text-center space-y-16">
              <div className="space-y-3">
                <p className="text-xs font-black uppercase tracking-[0.4em] text-[#0ea5e9] flex items-center justify-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0ea5e9] animate-ping" />INITIATE COLLABORATION
                </p>
                <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter text-white">Send Inquiry</h2>
                <p className="text-xs sm:text-sm font-mono text-white/50 max-w-xl mx-auto">Available for data engineering roles, analytics consulting, and collaborative AI innovations.</p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-3xl space-y-6 text-left bg-zinc-950 p-6 sm:p-12 md:p-16 border border-white/10 rounded-3xl relative shadow-2xl">
                <div className="grid md:grid-cols-2 gap-6 relative z-10">
                  <div className="space-y-2">
                    <label className="text-[10px] font-mono uppercase tracking-widest text-white/40">01. Your Name</label>
                    <input {...register('name')} placeholder="E.g. John Doe" className="w-full bg-black/60 border border-white/10 focus:border-[#0ea5e9] focus:bg-black p-4 rounded-xl outline-none transition-all text-sm font-medium" />
                    {errors.name && <p className="text-[10px] text-red-500 font-bold uppercase">{errors.name.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-mono uppercase tracking-widest text-white/40">02. Email Address</label>
                    <input {...register('email')} placeholder="you@example.com" className="w-full bg-black/60 border border-white/10 focus:border-[#0ea5e9] focus:bg-black p-4 rounded-xl outline-none transition-all text-sm font-medium" />
                    {errors.email && <p className="text-[10px] text-red-500 font-bold uppercase">{errors.email.message}</p>}
                  </div>
                </div>
                <div className="space-y-2 relative z-10">
                  <label className="text-[10px] font-mono uppercase tracking-widest text-white/40">03. Project Briefing / Inquiry</label>
                  <textarea {...register('message')} placeholder="Outline your data engineering requirements, analytics needs, or collaboration opportunities..." rows={5} className="w-full bg-black/60 border border-white/10 focus:border-[#0ea5e9] focus:bg-black p-4 rounded-xl outline-none transition-all resize-none text-sm font-medium" />
                  {errors.message && <p className="text-[10px] text-red-500 font-bold uppercase">{errors.message.message}</p>}
                </div>

                {submitStatus.status === 'success' && (
                  <div className="p-5 rounded-2xl bg-[#0ea5e9]/15 border border-[#0ea5e9]/40 text-[#0ea5e9] flex items-start gap-3 text-xs font-mono">
                    <Check className="w-5 h-5 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p className="font-bold text-sm tracking-wide uppercase text-white">Inquiry Dispatched Successfully</p>
                      <p className="leading-relaxed text-[#0ea5e9]">{submitStatus.message}</p>
                    </div>
                  </div>
                )}

                {submitStatus.status === 'fallback' && (
                  <div className="p-6 rounded-2xl bg-zinc-900 border border-white/20 space-y-4 text-xs font-mono">
                    <div className="flex items-start gap-2.5 text-yellow-400">
                      <Send className="w-4 h-4 shrink-0 mt-0.5" />
                      <p className="leading-relaxed text-white/90">{submitStatus.message}</p>
                    </div>
                    <div className="flex flex-wrap gap-2.5 pt-1">
                      {submitStatus.mailToUrl && (
                        <a href={submitStatus.mailToUrl} className="btn-ref-solid inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono cursor-pointer">
                          <Mail className="w-3.5 h-3.5" /><span>Open in Email App</span>
                        </a>
                      )}
                      {submitStatus.whatsappUrl && (
                        <a href={submitStatus.whatsappUrl} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-green-600 hover:bg-green-500 text-black font-bold text-xs font-mono cursor-pointer transition-all">
                          <Phone className="w-3.5 h-3.5" /><span>Send via WhatsApp (+91 9952627831)</span>
                        </a>
                      )}
                      <button type="button" onClick={() => { if (submitStatus.rawMessage) { navigator.clipboard.writeText(submitStatus.rawMessage); setCopiedInquiry(true); setTimeout(() => setCopiedInquiry(false), 2500); } }} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-mono cursor-pointer transition-all">
                        {copiedInquiry ? <Check className="w-3.5 h-3.5 text-[#0ea5e9]" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedInquiry ? 'Copied' : 'Copy Inquiry Text'}</span>
                      </button>
                    </div>
                  </div>
                )}

                <button type="submit" disabled={isSubmitting} className="btn-ref-solid w-full mt-4 flex items-center justify-center gap-3 text-xs tracking-[0.3em] glow-on-hover rounded-xl cursor-pointer">
                  {isSubmitting ? 'Transmitting...' : 'Dispatch Message'}
                  <Send className="w-4 h-4" />
                </button>
              </form>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 w-full max-w-3xl">
                <div className="p-5 rounded-2xl bg-zinc-950 border border-white/10 flex flex-col justify-between items-start text-left space-y-2">
                  <div className="flex justify-between items-center w-full">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-white/40">Official Email</span>
                    <Mail className="w-4 h-4 text-[#0ea5e9]" />
                  </div>
                  <a href="mailto:ahamedismail.official@gmail.com" className="text-xs sm:text-sm font-bold text-white hover:text-[#0ea5e9] transition-colors break-all">ahamedismail.official@gmail.com</a>
                  <button onClick={copyEmailToClipboard} className="inline-flex items-center gap-1.5 text-[10px] font-mono text-[#0ea5e9] hover:underline cursor-pointer pt-1">
                    {copiedEmail ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedEmail ? 'Copied to clipboard' : 'Click to copy email'}</span>
                  </button>
                </div>
                <div className="p-5 rounded-2xl bg-zinc-950 border border-white/10 flex flex-col justify-between items-start text-left space-y-2">
                  <div className="flex justify-between items-center w-full">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-white/40">Direct Phone</span>
                    <Phone className="w-4 h-4 text-[#0ea5e9]" />
                  </div>
                  <a href="tel:+919952627831" className="text-sm font-bold text-white hover:text-[#0ea5e9] transition-colors">+91 9952627831</a>
                  <p className="text-[10px] font-mono text-white/40">Voice & WhatsApp Available</p>
                </div>
                <div className="p-5 rounded-2xl bg-zinc-950 border border-white/10 flex flex-col justify-between items-start text-left space-y-2">
                  <div className="flex justify-between items-center w-full">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-white/40">Geographic Base</span>
                    <MapPin className="w-4 h-4 text-[#0ea5e9]" />
                  </div>
                  <p className="text-xs sm:text-sm font-bold text-white">Coimbatore & Chennai</p>
                  <p className="text-[10px] font-mono text-white/40">Tamil Nadu, India</p>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* ========== FOOTER ========== */}
        <footer className="py-16 px-4 sm:px-8 border-t border-white/10 text-center space-y-6 relative z-10 bg-black">
          <p className="text-[10px] sm:text-[11px] font-black uppercase tracking-[0.5em] text-white/40">
            AHAMED ISMAIL • COIMBATORE & CHENNAI • DATA ENGINEER & PATENT CO-INVENTOR
          </p>
          <div className="flex justify-center gap-4">
            <a href="https://github.com/ahamedismail-official" aria-label="GitHub" className="p-3 rounded-xl bg-zinc-950 border border-white/10 text-white/60 hover:text-white hover:border-[#0ea5e9] hover:bg-[#0ea5e9]/10 transition-all"><Github className="w-5 h-5" /></a>
            <a href="https://www.linkedin.com/in/ahamed-ismail-709340283" aria-label="LinkedIn" className="p-3 rounded-xl bg-zinc-950 border border-white/10 text-white/60 hover:text-white hover:border-[#0ea5e9] hover:bg-[#0ea5e9]/10 transition-all"><Linkedin className="w-5 h-5" /></a>
            <a href="tel:+919952627831" aria-label="Phone" className="p-3 rounded-xl bg-zinc-950 border border-white/10 text-white/60 hover:text-white hover:border-[#0ea5e9] hover:bg-[#0ea5e9]/10 transition-all"><Phone className="w-5 h-5" /></a>
            <a href="mailto:ahamedismail.official@gmail.com" aria-label="Email" className="p-3 rounded-xl bg-zinc-950 border border-white/10 text-white/60 hover:text-white hover:border-[#0ea5e9] hover:bg-[#0ea5e9]/10 transition-all"><Mail className="w-5 h-5" /></a>
          </div>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-3 text-[9px] font-mono text-white/30">
            <span>INDIAN PATENT APPLICATION NO: {PATENT_DETAILS.appNo}</span>
            <span className="hidden sm:inline">•</span>
            <span>ICSIE'25 PROCEEDINGS ISBN: {RESEARCH_DETAILS.isbn}</span>
            <span className="hidden sm:inline">•</span>
            <span>DATA ENGINEER @ APPLEXUS TECHNOLOGY</span>
          </div>
        </footer>

        {/* ========== MODALS ========== */}
        <AnimatePresence>
          {isPatentPdfModalOpen && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6" onClick={() => setIsPatentPdfModalOpen(false)}>
              <div className="relative max-w-5xl h-[92vh] w-full bg-zinc-950 border border-[#0ea5e9]/50 rounded-2xl overflow-hidden flex flex-col shadow-2xl" onClick={(e) => e.stopPropagation()}>
                <div className="flex justify-between items-center p-4 bg-black border-b border-white/10">
                  <div className="space-y-0.5">
                    <p className="text-[10px] font-mono text-[#0ea5e9]">OFFICIAL PATENT GAZETTE PUBLICATION</p>
                    <h3 className="text-sm sm:text-base font-black uppercase text-white truncate max-w-xl">Indian Patent Application No: {PATENT_DETAILS.appNo}</h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <a href={PATENT_DETAILS.pdfUrl} className="btn-ref-solid px-3 py-1.5 rounded-lg text-xs font-mono">Open PDF</a>
                    <button onClick={() => setIsPatentPdfModalOpen(false)} className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"><X className="w-5 h-5" /></button>
                  </div>
                </div>
                <div className="flex-1 bg-zinc-900 w-full h-full">
                  <iframe src={`${PATENT_DETAILS.pdfUrl}#toolbar=1`} title="Patent Document Fullscreen" className="w-full h-full border-0" />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {isResearchPdfModalOpen && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6" onClick={() => setIsResearchPdfModalOpen(false)}>
              <div className="relative max-w-5xl h-[92vh] w-full bg-zinc-950 border border-[#0ea5e9]/50 rounded-2xl overflow-hidden flex flex-col shadow-2xl" onClick={(e) => e.stopPropagation()}>
                <div className="flex justify-between items-center p-4 bg-black border-b border-white/10">
                  <div className="space-y-0.5">
                    <p className="text-[10px] font-mono text-[#0ea5e9]">NATIONAL CONFERENCE RESEARCH PAPER</p>
                    <h3 className="text-sm sm:text-base font-black uppercase text-white truncate max-w-xl">{RESEARCH_DETAILS.paperTitle}</h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <a href={RESEARCH_DETAILS.paperPdfUrl} className="btn-ref-solid px-3 py-1.5 rounded-lg text-xs font-mono">Open PDF</a>
                    <button onClick={() => setIsResearchPdfModalOpen(false)} className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"><X className="w-5 h-5" /></button>
                  </div>
                </div>
                <div className="flex-1 bg-zinc-900 w-full h-full">
                  <iframe src={`${RESEARCH_DETAILS.paperPdfUrl}#toolbar=1`} title="Research Paper Fullscreen" className="w-full h-full border-0" />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {isCertificateModalOpen && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8" onClick={() => setIsCertificateModalOpen(false)}>
              <div className="relative max-w-4xl max-h-[92vh] w-full bg-zinc-950 border border-[#0ea5e9]/50 rounded-2xl overflow-hidden p-4 sm:p-6 flex flex-col shadow-2xl" onClick={(e) => e.stopPropagation()}>
                <div className="flex justify-between items-center pb-3 border-b border-white/10">
                  <div className="space-y-0.5">
                    <p className="text-xs font-mono text-[#0ea5e9]">NATIONAL CONFERENCE PRESENTATION CERTIFICATE</p>
                    <h3 className="text-sm sm:text-base font-black uppercase text-white">ICSIE'25 • Karpagam Academy of Higher Education</h3>
                  </div>
                  <button onClick={() => setIsCertificateModalOpen(false)} className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"><X className="w-5 h-5" /></button>
                </div>
                <div className="my-4 flex items-center justify-center overflow-auto max-h-[75vh]">
                  <img src={RESEARCH_DETAILS.certificateImgUrl} alt="Presentation Certificate Full View" className="max-h-[70vh] object-contain rounded-lg shadow-2xl" />
                </div>
                <div className="pt-3 border-t border-white/10 flex justify-between items-center text-xs font-mono text-white/50">
                  <span>Proceedings ISBN: {RESEARCH_DETAILS.isbn}</span>
                  <span className="text-[#0ea5e9]">Presented: 21 March 2025</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
