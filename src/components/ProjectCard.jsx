import { motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react'

export default function ProjectCard({ project, index = 0 }) {
  return (
    <motion.article
      className={`project-card ${project.accent}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: 'easeOut' }}
    >
      <div className="project-top">
        <span className="project-number">{project.number} / PROJECT</span>
        <span className="project-symbol">
          <ArrowUpRight size={22} />
        </span>
      </div>
      <span className="eyebrow project-type">{project.type}</span>
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      <div className="tags project-tags">
        {project.tech.map((t) => (
          <span className="tag" key={t}>
            {t}
          </span>
        ))}
      </div>
      <div className="project-actions">
        <a href="#" onClick={(e) => e.preventDefault()} aria-label="GitHub placeholder">
          <Github size={16} /> GitHub
        </a>
        <a href="#" onClick={(e) => e.preventDefault()} aria-label="Live demo placeholder">
          <ExternalLink size={16} /> Live demo
        </a>
      </div>
    </motion.article>
  )
}
