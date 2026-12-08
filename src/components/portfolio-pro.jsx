import React, { useState, useEffect, useRef } from "react";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  ArrowUpRight,
  Sparkles,
  Trophy,
} from "lucide-react";

/* ---------- Theme: Violet Rose ---------- */
const C = {
  bg: "#0C0814",
  violet: "#C4B5FD",
  deep: "#6D28D9",
  rose: "#FDA4AF",
  heading: "#F5F3FF",
  text: "#D6D3E1",
  muted: "#A8A3B8",
};
const gradient = "linear-gradient(135deg,#6D28D9,#BE185D)";
const display = { color: C.heading, fontFamily: "'Space Grotesk', sans-serif" };

const nav = ["About", "Skills", "Projects", "Experience", "Achievements", "Contact"];

const projects = [
  {
    name: "MERN Stack Job Portal",
    year: "2026",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "Redis", "Tailwind CSS"],
    desc: "Developed a full-stack job portal featuring Candidate, Company, and Admin dashboards. Implemented job posting, searching, filtering, application management, favourites, JWT authentication, role-based authorization, resume and profile photo uploads. Integrated Redis caching and MongoDB Atlas, with responsive frontend deployment on Vercel and backend on Render.",
    link: "https://mern-job-portal-lexur.vercel.app/",
    featured: true,
    glow: "linear-gradient(135deg,#6D28D9,#FDA4AF)",
  },
  {
    name: "Resume vs Job Description Matcher",
    year: "2025",
    stack: ["Python", "Streamlit", "Scikit-learn", "TF-IDF", "Cosine Similarity", "NLP"],
    desc: "Built an NLP-based application that compares resumes with job descriptions using TF-IDF vectorization and Cosine Similarity. Generates ATS match scores, identifies matched and missing skills, and provides resume improvement suggestions through an interactive Streamlit interface.",
    featured: false,
    glow: "linear-gradient(135deg,#C4B5FD,#BE185D)",
  },
];

const skills = [
  { group: "Languages", items: ["Java", "JavaScript", "Python"], color: "#A78BFA" },
  { group: "Frontend", items: ["HTML5", "CSS3", "Tailwind CSS", "React.js", "EJS"], color: "#FDA4AF" },
  { group: "Backend", items: ["Node.js", "Express.js", "REST APIs", "JWT", "CORS"], color: "#C4B5FD" },
  { group: "Databases", items: ["MongoDB", "Mongoose", "MySQL"], color: "#FB7185" },
  {
    group: "Tools & Concepts",
    items: ["Git", "GitHub", "VS Code", "Postman", "MongoDB Atlas", "Vercel", "Render", "Streamlit", "DSA", "OOPS", "DBMS"],
    color: "#E879F9",
  },
];

const timeline = [
  {
    when: "June 01, 2026 – August 01, 2026",
    title: "MERN Stack Developer Intern — FutureX",
    body: "Completed a 2-month MERN Stack development internship. Gained practical experience with React.js, Node.js, Express.js, MongoDB, REST APIs, authentication, and frontend-backend integration. Worked on a MERN Stack Based Job Portal project.",
  },
  {
    when: "1 Month",
    title: "Python Programming Intern — YBI Foundation",
    body: "Worked on Python programming and developed practical projects including Rock Paper Scissors, Random Password Generator, and Contact Book. Practiced file handling, CRUD operations, debugging, and problem-solving.",
  },
  {
    when: "2026",
    title: "Certifications — KnowledgeGate & FutureX",
    body: "Completed JavaScript and Node.js, Express.js & MongoDB courses with KnowledgeGate, scoring 80% in both assessments. Also completed MERN Stack Development training and internship certification from FutureX.",
  },
];

const achievements = [
  "Solved 100+ problems on LeetCode using Java, covering Arrays, Hashing, Two Pointers, Binary Search, Stack, Queue, Linked Lists, and Trees.",
  "Maintained a 40+ day LeetCode daily solving streak and earned the 50-Day Badge.",
  "Consistently practiced Data Structures and Algorithms to strengthen analytical thinking and problem-solving skills.",
];

const strengths = ["Analytical Problem Solving", "Team Collaboration", "Adaptability", "Technical Communication"];

const snippet = `const app = express();
app.use(cors());
app.use(express.json());

router.post("/jobs", auth, async (req, res) => {
  const job = await Job.create(req.body);
  res.status(201).json(job);
});

vectors = TfidfVectorizer().fit_transform([resume, jd])
score = cosine_similarity(vectors[0], vectors[1])

useEffect(() => {
  fetchJobs();
}, []);

public int binarySearch(int[] arr, int target) {
  int low = 0, high = arr.length - 1;
}

git commit -m "ship it"

`;
const column = snippet.repeat(3);

function CodeBackground() {
  return (
    <div className="code-bg" aria-hidden="true">
      {[0, 1, 2, 3].map((i) => (
        <div key={i}>
          <pre>{column + column}</pre>
        </div>
      ))}
    </div>
  );
}

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&display=swap');
  * { font-family: 'Inter', sans-serif; }
  html { scroll-behavior: smooth; color-scheme: dark; }
  body { margin: 0; background: #0C0814; }

  .code-bg {
    position: fixed; inset: 0; z-index: 0; overflow: hidden; pointer-events: none;
    display: grid; grid-template-columns: repeat(auto-fit, minmax(360px, 1fr));
    gap: 32px; padding: 0 24px; opacity: 0.15;
  }
  .code-bg div { overflow: hidden; }
  .code-bg pre {
    margin: 0; font: 13px/1.9 Consolas, monospace; color: #C4B5FD;
    animation: code-up 70s linear infinite;
  }
  .code-bg div:nth-of-type(even) pre { color: #FDA4AF; animation-duration: 95s; }
  @keyframes code-up { to { transform: translateY(-50%); } }

  .glow-orb {
    position: absolute; border-radius: 999px; filter: blur(90px);
    opacity: 0.28; pointer-events: none; animation: float 14s ease-in-out infinite;
  }
  @keyframes float {
    0%, 100% { transform: translate(0,0) scale(1); }
    50% { transform: translate(30px,-40px) scale(1.08); }
  }

  .gradient-text {
    background: linear-gradient(90deg, #F5F3FF, #C4B5FD, #FDA4AF);
    -webkit-background-clip: text; background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  .section-title::after {
    content: ""; display: block; width: 56px; height: 3px; margin-top: 12px;
    border-radius: 3px; background: linear-gradient(90deg, #C4B5FD, #FDA4AF);
  }
  .nav-link { color: #A8A3B8; transition: color .2s ease; }
  .nav-link:hover { color: #FDA4AF; }

  .card {
    background: rgba(20,14,34,0.85);
    border: 1px solid rgba(196,181,253,0.16);
    backdrop-filter: blur(6px);
    transition: transform .3s ease, border-color .3s ease, box-shadow .3s ease;
  }
  .card:hover {
    transform: translateY(-4px);
    border-color: rgba(253,164,175,0.6);
    box-shadow: 0 10px 36px rgba(167,139,250,0.2);
  }
  .pill {
    border: 1px solid rgba(196,181,253,0.2);
    background: rgba(20,14,34,0.8);
    transition: border-color .2s ease;
  }
  .pill:hover { border-color: #FDA4AF; }

  @media (prefers-reduced-motion: reduce) {
    .code-bg pre, .glow-orb { animation: none; }
  }
`;

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Section({ id, eyebrow, title, children }) {
  const [ref, visible] = useReveal();
  return (
    <section
      id={id}
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: "opacity 0.7s ease, transform 0.7s ease",
      }}
      className="max-w-5xl mx-auto px-6 py-24 scroll-mt-20"
    >
      <p style={{ color: C.rose }} className="text-xs tracking-[0.25em] uppercase font-semibold mb-3">
        {eyebrow}
      </p>
      <h2 className="section-title text-3xl md:text-4xl font-bold mb-10" style={display}>
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function Portfolio() {
  const button = "pill text-sm font-semibold px-5 py-3 rounded-lg flex items-center gap-2";
  const primary = "text-white text-sm font-semibold px-6 py-3 rounded-lg flex items-center gap-2 hover:opacity-90 transition-opacity";

  return (
    <div style={{ background: C.bg, color: C.text, minHeight: "100vh", position: "relative", overflowX: "hidden" }}>
      <style>{styles}</style>

      <CodeBackground />

      {/* ambient background */}
      <div className="glow-orb" style={{ width: 500, height: 500, background: C.deep, top: -100, left: -150 }} />
      <div className="glow-orb" style={{ width: 400, height: 400, background: "#BE185D", top: 300, right: -150, animationDelay: "3s" }} />
      <div className="glow-orb" style={{ width: 450, height: 450, background: C.deep, bottom: -100, left: "30%", animationDelay: "6s" }} />

      {/* nav */}
      <header
        className="sticky top-0 z-20"
        style={{ backdropFilter: "blur(10px)", background: "rgba(12,8,20,0.82)", borderBottom: "1px solid rgba(196,181,253,0.1)" }}
      >
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <span style={display} className="font-bold text-lg">
            Aniket<span style={{ color: C.rose }}>.</span>
          </span>
          <nav className="hidden md:flex gap-7 text-sm">
            {nav.map((n) => (
              <a key={n} href={`#${n.toLowerCase()}`} className="nav-link">
                {n}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* hero */}
      <section className="max-w-5xl mx-auto px-6 pt-24 pb-20 relative z-10">
        <div className="pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs mb-6" style={{ color: C.rose }}>
          <Sparkles className="w-3.5 h-3.5" /> Open to Backend Developer & Full-Stack Developer opportunities.
        </div>
        <h1 style={{ fontFamily: "'Space Grotesk', sans-serif" }} className="gradient-text text-5xl md:text-6xl font-bold leading-[1.1] mb-6">
          Aniket Chauhan
        </h1>
        <p className="text-lg max-w-xl mb-2 leading-relaxed" style={{ color: C.muted }}>
          B.Tech Artificial Intelligence & Machine Learning student focused on Full-Stack Development,
          Backend Engineering, and building practical web applications.
        </p>
        <div className="flex items-center gap-1.5 text-sm mb-8" style={{ color: C.muted }}>
          <MapPin className="w-3.5 h-3.5" /> Haridwar, India
        </div>
        <div className="flex flex-wrap gap-4">
          <a href="#projects" style={{ background: gradient }} className={primary}>
            View Projects <ArrowUpRight className="w-4 h-4" />
          </a>
          <a href="#contact" className={button} style={{ color: C.heading }}>
            Get in Touch
          </a>
          <a href="/Aniket_Chauhan_Resume.pdf" download="Aniket_Chauhan_Resume.pdf" className={button} style={{ color: C.violet }}>
            <ExternalLink className="w-4 h-4" />
            Download Resume
          </a>
        </div>
      </section>

      <div className="relative z-10">
        <Section id="about" eyebrow="01 · About" title="Career summary">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="card md:col-span-2 rounded-2xl p-7 leading-relaxed" style={{ color: C.text }}>
              <p className="mb-4">
                B.Tech student with hands-on experience in full-stack web development using the MERN stack.
                Interested in JavaScript and backend development, with practical experience in building REST
                APIs, authentication systems, database integration, and responsive web applications.
              </p>
              <p>
                Alongside development, I regularly practice Data Structures and Algorithms using Java to
                improve problem-solving and analytical thinking. I enjoy learning through practical
                implementation and building solutions to real-world problems.
              </p>
            </div>
            <div className="card rounded-2xl p-7 flex flex-col justify-center gap-4">
              <div>
                <p className="text-3xl font-bold" style={display}>8.20</p>
                <p className="text-xs" style={{ color: C.muted }}>CGPA / 10</p>
              </div>
              <div>
                <p className="text-3xl font-bold" style={display}>2023–27</p>
                <p className="text-xs" style={{ color: C.muted }}>B.Tech Artificial Intelligence & Machine Learning</p>
              </div>
              <div>
                <p className="text-xl font-bold" style={display}>COER University</p>
                <p className="text-xs" style={{ color: C.muted }}>Roorkee</p>
              </div>
            </div>
          </div>
        </Section>

        <Section id="skills" eyebrow="02 · Skills" title="Technical skills">
          <div className="grid md:grid-cols-3 gap-5">
            {skills.map((s) => (
              <div key={s.group} className="card rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <span style={{ width: 8, height: 8, borderRadius: 999, background: s.color }} />
                  <h3 style={{ color: C.heading }} className="font-semibold">{s.group}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {s.items.map((i) => (
                    <span key={i} className="pill text-xs px-3 py-1 rounded-full" style={{ color: C.text }}>
                      {i}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects" eyebrow="03 · Projects" title="Project experience">
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((p) => (
              <div key={p.name} className="card rounded-2xl p-7 relative overflow-hidden">
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: p.glow }} />
                <div className="flex items-start justify-between mb-1 gap-3">
                  <h3 style={display} className="text-lg font-semibold">{p.name}</h3>
                  {p.featured && (
                    <span
                      className="text-[10px] uppercase tracking-wider px-2 py-1 rounded-full shrink-0"
                      style={{ background: "rgba(167,139,250,0.18)", color: C.violet }}
                    >
                      Featured
                    </span>
                  )}
                </div>
                <p className="text-xs mb-3" style={{ color: C.violet }}>{p.year}</p>
                <p className="text-sm leading-relaxed mb-4" style={{ color: C.muted }}>{p.desc}</p>
                {p.link && (
                  <a href={p.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm mb-4" style={{ color: C.rose }}>
                    View Live Project <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                <div className="flex flex-wrap gap-2">
                  {p.stack.map((t) => (
                    <span key={t} className="text-[11px] px-2.5 py-1 rounded-md" style={{ background: "rgba(196,181,253,0.1)", color: C.text }}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="experience" eyebrow="04 · Experience" title="Internships & certifications">
          <div className="relative pl-8" style={{ borderLeft: "2px solid rgba(196,181,253,0.18)" }}>
            {timeline.map((t, idx) => (
              <div key={t.title} className="mb-10 relative">
                <span
                  style={{
                    position: "absolute",
                    left: -39,
                    top: 4,
                    width: 12,
                    height: 12,
                    borderRadius: 999,
                    background: idx === 0 ? gradient : "#4C4363",
                  }}
                />
                <p className="text-xs font-semibold mb-1" style={{ color: C.rose }}>{t.when}</p>
                <h3 style={{ color: C.heading }} className="font-semibold mb-1">{t.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: C.muted }}>{t.body}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="achievements" eyebrow="05 · Achievements" title="Milestones">
          <div className="grid md:grid-cols-3 gap-5">
            {achievements.map((a) => (
              <div key={a} className="card rounded-2xl p-6 flex flex-col gap-3">
                <Trophy className="w-5 h-5" style={{ color: C.rose }} />
                <p className="text-sm leading-relaxed" style={{ color: C.text }}>{a}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-3 mt-8">
            {strengths.map((s) => (
              <span key={s} className="pill text-xs px-3.5 py-1.5 rounded-full" style={{ color: C.violet }}>
                {s}
              </span>
            ))}
          </div>
        </Section>

        <Section id="contact" eyebrow="06 · Contact" title="Let's talk">
          <div className="card rounded-2xl p-10 text-center">
            <p className="max-w-md mx-auto mb-8" style={{ color: C.muted }}>
              Interested in Backend Development and Full-Stack Development opportunities. Feel free to
              connect for collaborations, projects, or professional opportunities.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="mailto:akc010518@gmail.com" style={{ background: gradient }} className={primary}>
                <Mail className="w-4 h-4" /> akc010518@gmail.com
              </a>
              <a href="tel:+919149055392" className={button} style={{ color: C.heading }}>
                <Phone className="w-4 h-4" /> +91 9149055392
              </a>
            </div>
            <div className="flex flex-wrap justify-center gap-4 mt-4">
              <a href="https://github.com/Anik-akay1815" target="_blank" rel="noopener noreferrer" className={button} style={{ color: C.heading }}>
                <Github className="w-4 h-4" /> GitHub
              </a>
              <a href="https://www.linkedin.com/in/%C4%81%C3%B1%C3%ACk%C3%A9t-42a3502ab/" target="_blank" rel="noopener noreferrer" className={button} style={{ color: C.heading }}>
                <Linkedin className="w-4 h-4" /> LinkedIn
              </a>
            </div>
          </div>
        </Section>

        <footer className="text-center py-8 text-xs" style={{ color: C.muted }}>
          Aniket Chauhan · 2026
        </footer>
      </div>
    </div>
  );
}
