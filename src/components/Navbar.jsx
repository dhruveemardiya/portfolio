import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Moon, Sun, X } from 'lucide-react'

const links = ['About', 'Skills', 'Experience', 'Projects', 'Education', 'Contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', theme === 'light' ? '#f7f7fc' : '#272836')
  }, [theme])

  useEffect(() => {
    const sections = links
      .map((name) => document.getElementById(name.toLowerCase()))
      .filter(Boolean)
    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        })
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <header className="nav-wrap">
      <nav className="nav container">
        <a href="#home" className="brand" onClick={() => setActive('')} aria-label="dhruvi home">
          <span className="brand-mark brand-logo-d" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <defs>
                <linearGradient id="dhruviLogoGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#c4a7ff" />
                  <stop offset="50%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#5bc8ef" />
                </linearGradient>
              </defs>
              <path
                d="M6.5 4.5H12.2C16.6 4.5 19.5 7.4 19.5 12C19.5 16.6 16.6 19.5 12.2 19.5H6.5V4.5Z"
                stroke="url(#dhruviLogoGrad)"
                strokeWidth="2.3"
                strokeLinejoin="round"
              />
              <path
                className="brand-logo-chevron"
                d="M10.2 8.5L13.6 12L10.2 15.5"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="brand-name">
            Dhruvi<span className="brand-dot" aria-hidden="true" />
          </span>
        </a>

        <div className="nav-links">
          {links.map((x) => {
            const id = x.toLowerCase()
            const isActive = active === id
            return (
              <a
                key={x}
                href={`#${id}`}
                className={`nav-link ${isActive ? 'active' : ''}`}
              >
                {x}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="nav-active-bar"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            )
          })}
        </div>

        <div className="nav-actions">
          <motion.button
            type="button"
            className="theme-toggle"
            onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.94 }}
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </motion.button>

          <motion.a
            className="nav-cta"
            href="#contact"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            Let's talk <span>↗</span>
          </motion.a>

          <button
            className="menu-btn"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle navigation"
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="nav-mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
          >
            {links.map((x) => {
              const id = x.toLowerCase()
              return (
                <a
                  key={x}
                  href={`#${id}`}
                  className={active === id ? 'active' : ''}
                  onClick={() => setOpen(false)}
                >
                  {x}
                </a>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
