import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, Github, Linkedin, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react'

const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/dhruvimardiya76@gmail.com'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'success' | 'error'

  const submit = async (e) => {
    e.preventDefault()
    if (status === 'sending') return
    setStatus('sending')

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _subject: `Portfolio enquiry from ${form.name}`,
          _template: 'table',
        }),
      })

      if (!response.ok) throw new Error('Submission failed')

      setStatus('success')
      setForm({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  const update = (e) => {
    if (status !== 'idle') setStatus('idle')
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="contact-grid">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <span className="eyebrow">GET IN TOUCH</span>
            <h2>
              Have a project
              <br />
              in <span className="gradient-text">mind?</span>
            </h2>
            <p className="contact-copy">
              I’d love to hear about what you're building. Let's connect and create something
              meaningful.
            </p>
            <div className="contact-details">
              <a
                className="contact-item-link"
                href="mailto:dhruvimardiya76@gmail.com?subject=Portfolio%20Enquiry"
                aria-label="Send an email to dhruvimardiya76@gmail.com"
                title="Click to email dhruvimardiya76@gmail.com"
              >
                <span>
                  <Mail />
                </span>
                <div>
                  <small>EMAIL ME</small>
                  <b>dhruvimardiya76@gmail.com</b>
                </div>
                <ArrowUpRight className="contact-arrow" />
              </a>
              <a
                className="contact-item-link"
                href="tel:+917984181110"
                aria-label="Call +91 79841 81110"
                title="Click to call +91 79841 81110"
              >
                <span>
                  <Phone />
                </span>
                <div>
                  <small>CALL ME</small>
                  <b>+91 79841 81110</b>
                </div>
                <ArrowUpRight className="contact-arrow" />
              </a>
              <div className="contact-item-static">
                <span>
                  <MapPin />
                </span>
                <div>
                  <small>LOCATION</small>
                  <b>Ahmedabad, Gujarat, India</b>
                </div>
              </div>
              <a
                className="contact-item-link"
                href="https://github.com/dhruveemardiya"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Visit Dhruvi Maradiya on GitHub"
                title="Visit GitHub profile"
              >
                <span>
                  <Github />
                </span>
                <div>
                  <small>GITHUB</small>
                  <b>github.com/dhruveemardiya</b>
                </div>
                <ArrowUpRight className="contact-arrow" />
              </a>
              <a
                className="contact-item-link"
                href="https://www.linkedin.com/in/dhruvi-mardiya-58bb8a280"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Visit Dhruvi Maradiya on LinkedIn"
                title="Visit LinkedIn profile"
              >
                <span>
                  <Linkedin />
                </span>
                <div>
                  <small>LINKEDIN</small>
                  <b>linkedin.com/in/dhruvi-mardiya-58bb8a280</b>
                </div>
                <ArrowUpRight className="contact-arrow" />
              </a>
            </div>
          </motion.div>

          <motion.form
            className="contact-form"
            onSubmit={submit}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
          >
            <h3>Send a message</h3>
            <label>
              Your name
              <input
                required
                name="name"
                value={form.name}
                onChange={update}
                placeholder="Jane Smith"
              />
            </label>
            <label>
              Email address
              <input
                required
                type="email"
                name="email"
                value={form.email}
                onChange={update}
                placeholder="jane@example.com"
              />
            </label>
            <label>
              Your message
              <textarea
                required
                rows="5"
                name="message"
                value={form.message}
                onChange={update}
                placeholder="Tell me about your project..."
              />
            </label>
            <motion.button
              className="button button-primary"
              type="submit"
              disabled={status === 'sending'}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              {status === 'sending' ? (
                <>
                  Sending... <Loader2 size={16} className="spin" />
                </>
              ) : (
                <>
                  Send message <Send size={16} />
                </>
              )}
            </motion.button>

            {status === 'success' && (
              <p className="form-status success" role="status">
                <CheckCircle2 size={15} /> Thank you! Your message has been sent directly to my
                email.
              </p>
            )}

            {status === 'error' && (
              <p className="form-status error" role="alert">
                Could not send right now. Please email me directly at{' '}
                <a href="mailto:dhruvimardiya76@gmail.com">dhruvimardiya76@gmail.com</a>.
              </p>
            )}

            <small className="form-note">
              Messages are sent directly to dhruvimardiya76@gmail.com; no data is stored on this
              website.
            </small>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
