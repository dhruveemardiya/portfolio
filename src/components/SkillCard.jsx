import { motion } from 'framer-motion'
import {
  Binary,
  Bot,
  Braces,
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  FileCode2,
  FileSearch,
  GitBranch,
  Globe,
  KeyRound,
  Layers,
  Layout,
  MessageSquare,
  Palette,
  Rocket,
  Search,
  Send,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Wand2,
  Workflow,
  Wrench,
  Zap,
} from 'lucide-react'

const CATEGORY_ICONS = {
  server: Server,
  layout: Layout,
  database: Database,
  sparkles: Sparkles,
  workflow: Workflow,
  wrench: Wrench,
  bot: Bot,
}

const TECH_ICONS = {
  Python: Code2,
  Django: Layers,
  'Django REST Framework': Braces,
  FastAPI: Zap,
  Flask: Terminal,
  'REST APIs': Globe,
  'JWT Authentication': KeyRound,
  'Role-Based Access Control': ShieldCheck,
  React: Layers,
  JavaScript: FileCode2,
  HTML5: Code2,
  CSS3: Palette,
  'Tailwind CSS': Wand2,
  MySQL: Database,
  PostgreSQL: Database,
  SQLite: Database,
  'AI Agents': Bot,
  'OpenAI APIs': BrainCircuit,
  'Gemini APIs': Sparkles,
  'Claude APIs': MessageSquare,
  Embeddings: Binary,
  'Prompt Engineering': Sparkles,
  'Document Q&A': FileSearch,
  'AI Chatbots': MessageSquare,
  'Web Scraping': Globe,
  BeautifulSoup: Search,
  Scrapy: Workflow,
  Selenium: Cpu,
  Requests: Send,
  'Data Extraction': FileSearch,
  'API Scraping': Braces,
  'Automation Scripts': Terminal,
  Git: GitBranch,
  GitHub: GitBranch,
  Postman: Send,
  Render: Server,
  Vercel: Rocket,
  Cursor: Terminal,
  'GitHub Copilot': Bot,
  ChatGPT: MessageSquare,
  Claude: Sparkles,
  'Google Antigravity': Cpu,
  Codex: Code2,
  'Google AI Studio': BrainCircuit,
}

export default function SkillCard({ skill, index }) {
  const CategoryIcon = CATEGORY_ICONS[skill.icon] || Code2

  return (
    <motion.article
      className={`skill-card ${skill.featured ? 'skill-card-featured' : ''}`}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: 'easeOut' }}
    >
      <div className="skill-card-top">
        <div className="skill-icon">
          <CategoryIcon size={20} />
        </div>
        {skill.badge && <span className="skill-badge-pill">{skill.badge}</span>}
      </div>

      <h3>{skill.title}</h3>

      <div className="tags">
        {skill.items.map((item) => {
          const TechIcon = TECH_ICONS[item] || Code2
          return (
            <span className="tag skill-tag" key={item}>
              <TechIcon size={12} className="skill-tag-icon" />
              <span>{item}</span>
            </span>
          )
        })}
      </div>
    </motion.article>
  )
}
