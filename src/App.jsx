import { MotionConfig, motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  Briefcase,
  Database,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  MapPin,
  Sparkles,
  Workflow,
} from 'lucide-react'
import Navbar from './components/Navbar'
import SectionTitle from './components/SectionTitle'
import SkillCard from './components/SkillCard'
import ProjectCard from './components/ProjectCard'
import Contact from './components/Contact'
import DeveloperAnimation from './components/DeveloperAnimation'
import { projects, skills } from './data'

const heroStagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
}

const heroItem = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

const experienceTags = ['Python', 'Django', 'DRF', 'FastAPI', 'MySQL', 'React', 'AI']

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <section id="home" className="hero">
          <div className="hero-orb orb-one" />
          <div className="hero-orb orb-two" />
          <div className="container hero-inner">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={heroStagger}
              className="hero-content"
            >
              <motion.div variants={heroItem} className="availability">
                <span className="pulse" /> PYTHON DEVELOPER · AI ENTHUSIAST
              </motion.div>
              <motion.p variants={heroItem} className="hero-intro">
                Hello, I'm
              </motion.p>
              <motion.h1 variants={heroItem}>
                Dhruvi
                <br />
                <span className="gradient-text">Maradiya.</span>
              </motion.h1>
              <motion.h2 variants={heroItem}>
                Python Full Stack Developer <span className="muted">|</span> AI / GenAI Developer
              </motion.h2>
              <motion.p variants={heroItem} className="hero-description">
                I build reliable web applications and intelligent AI-powered experiences — turning
                complex ideas into clean, useful products.
              </motion.p>
              <motion.div variants={heroItem} className="hero-actions">
                <motion.a
                  className="button button-primary"
                  href="#projects"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.98 }}
                >
                  View projects <ArrowUpRight size={17} />
                </motion.a>
                <motion.a
                  className="button button-secondary"
                  href="/Dhruvi-Maradiya-Resume.pdf"
                  download="Dhruvi-Maradiya-Resume.pdf"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Download size={17} /> Download resume
                </motion.a>
                <motion.a
                  className="button button-outline"
                  href="#contact"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Contact me <ArrowUpRight size={17} />
                </motion.a>
              </motion.div>
              <motion.div variants={heroItem} className="hero-meta">
                <span className="hero-location">
                  <MapPin size={15} /> Ahmedabad, Gujarat, India
                </span>
                <span className="meta-divider" />
                <span className="exp-badge">
                  <span className="exp-dot" />
                  <Briefcase size={13} />
                  1.3+ Years Experience
                </span>
              </motion.div>
            </motion.div>
            <DeveloperAnimation />
          </div>
          <a href="#about" className="scroll-cue">
            <ArrowDown size={15} /> SCROLL TO EXPLORE
          </a>
        </section>

        <section id="about" className="section">
          <div className="container about-grid">
            <div>
              <SectionTitle
                eyebrow="A LITTLE ABOUT ME"
                title={
                  <>
                    Building with logic.
                    <br />
                    <span className="gradient-text">Creating with purpose.</span>
                  </>
                }
              />
            </div>
            <motion.div
              className="about-copy"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
            >
              <p className="lead">
                I'm a Python Full Stack Developer with a growing focus on AI and Generative AI,
                passionate about building products that solve real-world problems.
              </p>
              <p>
                Currently working at <strong>Techno Adviser Pvt. Ltd.</strong> in Ahmedabad, I work
                across backend development, REST API integration, data scraping and AI-powered
                features. I enjoy learning new technologies and turning ideas into practical,
                scalable applications.
              </p>
              <div className="about-stats">
                <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.2 }}>
                  <b>1.3+</b>
                  <span>Years hands-on experience</span>
                </motion.div>
                <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.2 }}>
                  <b>3</b>
                  <span>Featured projects</span>
                </motion.div>
                <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.2 }}>
                  <b>Full stack</b>
                  <span>From API to interface</span>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="skills" className="section section-alt">
          <div className="container">
            <SectionTitle
              eyebrow="MY TOOLKIT"
              title={
                <>
                  Skills &amp; <span className="gradient-text">technologies</span>
                </>
              }
              description="A practical toolkit for building full-stack applications and AI-powered solutions."
            />
            <div className="skills-grid">
              {skills.map((s, i) => (
                <SkillCard key={s.title} skill={s} index={i} />
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="section">
          <div className="container">
            <SectionTitle
              eyebrow="WHERE I'VE WORKED"
              title={
                <>
                  Professional <span className="gradient-text">experience</span>
                </>
              }
            />
            <div className="timeline">
              <motion.div
                className="timeline-progress"
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
              />
              <motion.div
                className="timeline-dot"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: 0.1 }}
              />
              <motion.div
                className="experience-card"
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
              >
                <div className="experience-top">
                  <div>
                    <span className="eyebrow">SEP 2025 — PRESENT</span>
                    <h3>Python Full Stack Developer</h3>
                    <p className="company">
                      Techno Adviser Pvt. Ltd. <span>· Ahmedabad, India</span>
                    </p>
                  </div>
                  <span className="current-pill">
                    <i /> Current role
                  </span>
                </div>
                <ul>
                  <li>
                    Develop and maintain production web applications using Python, Django, DRF,
                    FastAPI, MySQL and React.
                  </li>
                  <li>Build REST APIs and integrate frontend interfaces with backend services.</li>
                  <li>Work on data scraping workflows and AI-powered application features.</li>
                </ul>
                <div className="tags">
                  {experienceTags.map((x, idx) => (
                    <motion.span
                      className="tag"
                      key={x}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: 0.15 + idx * 0.04 }}
                    >
                      {x}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section id="projects" className="section section-alt">
          <div className="container">
            <SectionTitle
              eyebrow="SELECTED WORK"
              title={
                <>
                  Projects I've <span className="gradient-text">built</span>
                </>
              }
              description="A selection of practical applications across full-stack development and AI."
            />
            <div className="projects-grid">
              {projects.map((p, i) => (
                <ProjectCard key={p.number} project={p} index={i} />
              ))}
            </div>
          </div>
        </section>

        <section className="section ai-section">
          <motion.div
            className="container ai-panel"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
          >
            <div className="ai-glow" />
            <div className="ai-content">
              <span className="eyebrow">
                <Sparkles size={14} /> BEYOND TRADITIONAL DEVELOPMENT
              </span>
              <h2>
                Exploring the next wave
                <br />
                of <span className="gradient-text">intelligence.</span>
              </h2>
              <p>
                I'm especially interested in Generative AI — connecting language models with useful
                data, tools and workflows to create experiences that feel genuinely helpful.
              </p>
              <div className="ai-points">
                <span>
                  <BrainCircuit /> RAG pipelines
                </span>
                <span>
                  <Workflow /> AI agents
                </span>
                <span>
                  <Database /> Vector search
                </span>
              </div>
            </div>
            <div className="ai-visual">
              <svg className="ai-links-svg" viewBox="0 0 280 260" fill="none" aria-hidden="true">
                <line x1="140" y1="34" x2="140" y2="130" stroke="#9d7bf355" strokeWidth="1.3" />
                <line x1="250" y1="130" x2="140" y2="130" stroke="#5bc8ef55" strokeWidth="1.3" />
                <line x1="140" y1="226" x2="140" y2="130" stroke="#9d7bf355" strokeWidth="1.3" />
                <line x1="30" y1="130" x2="140" y2="130" stroke="#5bc8ef55" strokeWidth="1.3" />
              </svg>
              <div className="ai-ring ring-a" />
              <div className="ai-ring ring-b" />
              <motion.div
                className="ai-core"
                animate={{
                  boxShadow: [
                    '0 0 40px #8059df55',
                    '0 0 72px #5bc8ef77',
                    '0 0 40px #8059df55',
                  ],
                }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Sparkles size={40} />
              </motion.div>
              <span className="node node-a">LLM</span>
              <span className="node node-b">RAG</span>
              <span className="node node-c">DATA</span>
              <span className="node node-d">AI</span>
            </div>
          </motion.div>
        </section>

        <section id="education" className="section">
          <div className="container education-row">
            <div>
              <SectionTitle
                eyebrow="LEARNING FOUNDATION"
                title={
                  <>
                    Education &amp; <span className="gradient-text">growth</span>
                  </>
                }
              />
              <motion.p
                className="education-note"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: 0.1 }}
              >
                A foundation in information technology, backed by continuous hands-on learning.
              </motion.p>
            </div>
            <motion.div
              className="education-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              whileHover={{ y: -4 }}
            >
              <span className="education-icon">
                <GraduationCap size={25} />
              </span>
              <div>
                <span className="eyebrow">POSTGRADUATE</span>
                <h3>M.Sc. IT &amp; CA</h3>
                <p>Master of Science in Information Technology &amp; Computer Applications</p>
              </div>
              <span className="edu-check">✓</span>
            </motion.div>
          </div>
        </section>

        <Contact />
      </main>

      <motion.footer
        className="footer"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
      >
        <div className="container footer-inner">
          <a href="#home" className="brand">
            dhruvi<span className="accent">.</span>
          </a>
          <p>Designed &amp; built with curiosity and code.</p>
          <div className="footer-links">
            <a href="mailto:dhruvimardiya76@gmail.com">
              <MailIcon /> Email
            </a>
            <a href="tel:+917984181110">
              <span>☎</span> Phone
            </a>
            <a
              href="https://github.com/dhruveemardiya"
              target="_blank"
              rel="noreferrer noopener"
            >
              <Github size={13} /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/dhruvi-mardiya-58bb8a280"
              target="_blank"
              rel="noreferrer noopener"
            >
              <Linkedin size={13} /> LinkedIn
            </a>
            <a href="#home">Back to top ↑</a>
          </div>
          <small>© {new Date().getFullYear()} Dhruvi Maradiya. All rights reserved.</small>
        </div>
      </motion.footer>
    </MotionConfig>
  )
}

function MailIcon() {
  return <span>✉</span>
}

export default App
