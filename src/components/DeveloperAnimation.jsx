import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Braces, Cpu, Database, FileText, Globe, Layers, Sparkles, Terminal } from 'lucide-react'

const SCENES = [
  { id: 'python', label: 'Python', tag: 'CORE LOGIC' },
  { id: 'api', label: 'FastAPI / Django', tag: 'REST API' },
  { id: 'react', label: 'React', tag: 'FRONTEND UI' },
  { id: 'genai', label: 'AI / GenAI', tag: 'RAG PIPELINE' },
  { id: 'vector', label: 'Vector DB', tag: 'EMBEDDINGS' },
]

const SCENE_DURATION_MS = 3400

const PYTHON_LINES = [
  [
    { text: 'async def ', cls: 'dev-kw' },
    { text: 'generate_answer', cls: 'dev-fn' },
    { text: '(query: ', cls: 'dev-plain' },
    { text: 'str', cls: 'dev-type' },
    { text: '):', cls: 'dev-plain' },
  ],
  [
    { text: '  ctx = ', cls: 'dev-plain' },
    { text: 'await ', cls: 'dev-kw' },
    { text: 'vector_db.', cls: 'dev-plain' },
    { text: 'search', cls: 'dev-fn' },
    { text: '(query, k=', cls: 'dev-plain' },
    { text: '4', cls: 'dev-num' },
    { text: ')', cls: 'dev-plain' },
  ],
  [
    { text: '  prompt = ', cls: 'dev-plain' },
    { text: 'build_rag_prompt', cls: 'dev-fn' },
    { text: '(query, ctx)', cls: 'dev-plain' },
  ],
  [
    { text: '  ', cls: 'dev-plain' },
    { text: 'return ', cls: 'dev-kw' },
    { text: 'await ', cls: 'dev-kw' },
    { text: 'llm.', cls: 'dev-plain' },
    { text: 'stream', cls: 'dev-fn' },
    { text: '(prompt)', cls: 'dev-plain' },
  ],
  [
    { text: '# ✓ typed · async · production ready', cls: 'dev-cmt' },
  ],
]

const PARTICLES = [
  { id: 1, x: '12%', y: '20%', size: 3, dur: 4.5, delay: 0 },
  { id: 2, x: '84%', y: '18%', size: 4, dur: 5.2, delay: 0.7 },
  { id: 3, x: '22%', y: '78%', size: 3, dur: 4.8, delay: 1.1 },
  { id: 4, x: '76%', y: '82%', size: 3, dur: 5.5, delay: 0.4 },
  { id: 5, x: '52%', y: '14%', size: 2, dur: 4.1, delay: 1.6 },
]

function PythonScene() {
  const [visibleLines, setVisibleLines] = useState(1)

  useEffect(() => {
    setVisibleLines(1)
    const timers = PYTHON_LINES.slice(1).map((_, idx) =>
      setTimeout(() => setVisibleLines(idx + 2), (idx + 1) * 460)
    )
    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <div className="dev-scene dev-scene-python">
      <div className="dev-scene-header">
        <span className="dev-badge dev-badge-blue">
          <Terminal size={12} /> rag_engine.py
        </span>
        <span className="dev-metric">Python 3.12</span>
      </div>
      <div className="dev-code-box">
        {PYTHON_LINES.map((tokens, i) => (
          <motion.div
            key={i}
            className="dev-code-line"
            initial={{ opacity: 0, x: -8 }}
            animate={{
              opacity: i < visibleLines ? 1 : 0.14,
              x: i < visibleLines ? 0 : -4,
            }}
            transition={{ duration: 0.28 }}
          >
            <span className="dev-ln">{i + 1}</span>
            <span className="dev-code-text">
              {tokens.map((t, j) => (
                <span key={j} className={t.cls}>
                  {t.text}
                </span>
              ))}
              {i === visibleLines - 1 && <span className="dev-cursor" />}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function ApiScene() {
  return (
    <div className="dev-scene dev-scene-api">
      <div className="dev-scene-header">
        <span className="dev-badge dev-badge-purple">
          <Globe size={12} /> FastAPI · Django DRF
        </span>
        <span className="dev-status-ok">200 OK · 38ms</span>
      </div>

      <div className="dev-api-flow">
        <motion.div
          className="dev-api-pill"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <span className="dev-method">POST</span>
          <code>/api/v1/ai/query</code>
        </motion.div>

        <div className="dev-wire">
          <div className="dev-wire-line" />
          <motion.div
            className="dev-wire-packet"
            animate={{ x: [0, 210], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>

        <motion.div
          className="dev-json-card"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, delay: 0.25 }}
        >
          <div className="dev-json-row">
            <span className="dev-kw">"status"</span>: <span className="dev-num">"success"</span>,
          </div>
          <div className="dev-json-row">
            <span className="dev-kw">"model"</span>: <span className="dev-fn">"rag-gpt-4o"</span>,
          </div>
          <div className="dev-json-row">
            <span className="dev-kw">"tokens"</span>: <span className="dev-type">148</span>,
            <span className="dev-kw"> "cached"</span>: <span className="dev-num">true</span>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

function ReactScene() {
  return (
    <div className="dev-scene dev-scene-react">
      <div className="dev-scene-header">
        <span className="dev-badge dev-badge-blue">
          <Layers size={12} /> React Component Tree
        </span>
        <span className="dev-metric">60 fps</span>
      </div>

      <div className="dev-react-layout">
        <div className="dev-react-tree">
          <motion.div
            className="dev-comp-node active"
            animate={{ borderColor: ['#5bc8ef66', '#a78bfacc', '#5bc8ef66'] }}
            transition={{ duration: 2.2, repeat: Infinity }}
          >
            <Braces size={12} /> &lt;AssistantApp /&gt;
          </motion.div>
          <div className="dev-comp-children">
            <motion.div
              className="dev-comp-node"
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 }}
            >
              &lt;StreamOutput /&gt;
            </motion.div>
            <motion.div
              className="dev-comp-node"
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              &lt;VectorCitations /&gt;
            </motion.div>
          </div>
        </div>

        <div className="dev-react-preview">
          <div className="dev-preview-bar">
            <span className="dev-dot" />
            <span>Live UI Stream</span>
          </div>
          <motion.div
            className="dev-stream-line w-85"
            animate={{ opacity: [0.45, 1, 0.45] }}
            transition={{ duration: 1.4, repeat: Infinity }}
          />
          <motion.div
            className="dev-stream-line w-65"
            animate={{ opacity: [0.35, 0.95, 0.35] }}
            transition={{ duration: 1.4, delay: 0.25, repeat: Infinity }}
          />
          <div className="dev-chip-row">
            <span>src_01.pdf</span>
            <span>score 0.94</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function GenAiScene() {
  return (
    <div className="dev-scene dev-scene-genai">
      <div className="dev-scene-header">
        <span className="dev-badge dev-badge-purple">
          <Sparkles size={12} /> Neural &amp; RAG Graph
        </span>
        <span className="dev-metric">Multi-Step Agent</span>
      </div>

      <div className="dev-graph-wrap">
        <svg className="dev-graph-svg" viewBox="0 0 340 165" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="devWireGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.35" />
              <stop offset="50%" stopColor="#5bc8ef" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.35" />
            </linearGradient>
          </defs>

          <path d="M52 46 C105 46, 115 82, 168 82" stroke="url(#devWireGrad)" strokeWidth="1.6" />
          <path d="M52 120 C105 120, 115 82, 168 82" stroke="url(#devWireGrad)" strokeWidth="1.6" />
          <path d="M172 82 C222 82, 232 46, 286 46" stroke="url(#devWireGrad)" strokeWidth="1.6" />
          <path d="M172 82 C222 82, 232 120, 286 120" stroke="url(#devWireGrad)" strokeWidth="1.6" />

          <motion.circle
            r="3.5"
            fill="#5bc8ef"
            animate={{ cx: [52, 168, 286], cy: [46, 82, 46], opacity: [0, 1, 0] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.circle
            r="3.5"
            fill="#c4a7ff"
            animate={{ cx: [52, 168, 286], cy: [120, 82, 120], opacity: [0, 1, 0] }}
            transition={{ duration: 1.9, delay: 0.7, repeat: Infinity, ease: 'easeInOut' }}
          />
        </svg>

        <div className="dev-graph-node node-tl">Prompt</div>
        <div className="dev-graph-node node-bl">Context</div>
        <motion.div
          className="dev-graph-core"
          animate={{ boxShadow: ['0 0 18px #8b5cf644', '0 0 34px #5bc8ef66', '0 0 18px #8b5cf644'] }}
          transition={{ duration: 2.2, repeat: Infinity }}
        >
          <Cpu size={18} />
          <span>LLM</span>
        </motion.div>
        <div className="dev-graph-node node-tr">Tools</div>
        <div className="dev-graph-node node-br">Answer</div>
      </div>
    </div>
  )
}

function VectorScene() {
  return (
    <div className="dev-scene dev-scene-vector">
      <div className="dev-scene-header">
        <span className="dev-badge dev-badge-blue">
          <Database size={12} /> Vector Pipeline
        </span>
        <span className="dev-metric">Cosine · 1536d</span>
      </div>

      <div className="dev-vector-flow">
        <motion.div
          className="dev-vec-step"
          animate={{ borderColor: ['#34304c', '#8b5cf6aa', '#34304c'] }}
          transition={{ duration: 2.4, repeat: Infinity, delay: 0 }}
        >
          <FileText size={16} />
          <b>Docs</b>
          <small>Chunked PDF</small>
        </motion.div>

        <motion.span
          className="dev-vec-arrow"
          animate={{ opacity: [0.3, 1, 0.3], x: [0, 3, 0] }}
          transition={{ duration: 1.4, repeat: Infinity }}
        >
          →
        </motion.span>

        <motion.div
          className="dev-vec-step"
          animate={{ borderColor: ['#34304c', '#5bc8efaa', '#34304c'] }}
          transition={{ duration: 2.4, repeat: Infinity, delay: 0.6 }}
        >
          <Database size={16} />
          <b>Embeddings</b>
          <small>[0.82, -0.14, 0.91]</small>
        </motion.div>

        <motion.span
          className="dev-vec-arrow"
          animate={{ opacity: [0.3, 1, 0.3], x: [0, 3, 0] }}
          transition={{ duration: 1.4, delay: 0.35, repeat: Infinity }}
        >
          →
        </motion.span>

        <motion.div
          className="dev-vec-step highlight"
          animate={{ borderColor: ['#5bc8ef66', '#a78bfacc', '#5bc8ef66'] }}
          transition={{ duration: 2.4, repeat: Infinity, delay: 1.2 }}
        >
          <Sparkles size={16} />
          <b>AI Output</b>
          <small>Grounded Reply</small>
        </motion.div>
      </div>
    </div>
  )
}

export default function DeveloperAnimation() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SCENES.length)
    }, SCENE_DURATION_MS)
    return () => clearInterval(interval)
  }, [])

  const current = SCENES[activeIndex]

  return (
    <motion.div
      className="hero-visual"
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.75, delay: 0.15 }}
    >
      <div className="visual-grid" />

      <div className="dev-stage" role="region" aria-label="Animated technical stack showcase">
        <div className="dev-stage-glow" />

        {PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            className="dev-particle"
            style={{ left: p.x, top: p.y, width: p.size, height: p.size }}
            animate={{ y: [-6, 6, -6], opacity: [0.2, 0.7, 0.2] }}
            transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}

        <div className="dev-stage-top">
          <div className="dev-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <span className="dev-stage-tag">{current.tag}</span>
          <span className="dev-live-pill">
            <span className="dev-live-dot" /> LIVE LOOP
          </span>
        </div>

        <div className="dev-stage-body">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.32, ease: 'easeOut' }}
              className="dev-scene-wrap"
            >
              {current.id === 'python' && <PythonScene />}
              {current.id === 'api' && <ApiScene />}
              {current.id === 'react' && <ReactScene />}
              {current.id === 'genai' && <GenAiScene />}
              {current.id === 'vector' && <VectorScene />}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="dev-stage-tabs">
          {SCENES.map((scene, idx) => (
            <button
              key={scene.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`dev-tab ${idx === activeIndex ? 'active' : ''}`}
            >
              <span>{scene.label}</span>
              {idx === activeIndex && (
                <motion.span
                  key={`bar-${activeIndex}`}
                  className="dev-tab-progress"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: SCENE_DURATION_MS / 1000, ease: 'linear' }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="visual-caption">
        PYTHON FULL STACK <span /> AI &amp; GENAI
      </div>
    </motion.div>
  )
}
