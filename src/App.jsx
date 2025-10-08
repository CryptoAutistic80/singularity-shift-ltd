import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Menu,
  X,
  ArrowUpRight,
  ShieldCheck,
  Radar,
  Code2,
  Layers,
  Sparkles,
  Cpu,
  Globe,
  MessageCircle,
  Hexagon,
  GitBranch,
  Network,
  Workflow,
  CloudCog,
} from 'lucide-react';
import orbitLogo from './assets/orbit-logo.svg';

const navItems = [
  { href: '#about', label: 'About' },
  { href: '#products', label: 'Products' },
  { href: '#capabilities', label: 'Capabilities' },
  { href: '#stack', label: 'Tech Stack' },
  { href: '#contact', label: 'Contact' },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 * i, duration: 0.6, ease: 'easeOut' },
  }),
};

const gradientText = {
  background: 'linear-gradient(120deg, #38bdf8, #6366f1 45%, #f472b6 90%)',
  WebkitBackgroundClip: 'text',
  color: 'transparent',
};

const SectionTitle = ({ kicker, title, description }) => (
  <div className="section-heading">
    <motion.span
      className="kicker"
      initial={{ opacity: 0, y: -12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5 }}
    >
      {kicker}
    </motion.span>
    <motion.h2
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
    >
      {title}
    </motion.h2>
    {description && (
      <motion.p
        className="section-description"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        {description}
      </motion.p>
    )}
  </div>
);

const GlassCard = ({ children, className = '' }) => (
  <motion.div
    className={`glass-card ${className}`}
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.6 }}
  >
    {children}
  </motion.div>
);

function Header({ isOpen, onToggle, onClose }) {
  return (
    <header className="site-header">
      <div className="container nav-content">
        <a href="#hero" className="brand" onClick={onClose}>
          <img src={orbitLogo} alt="Singularity Shift orbital logo" />
          <div>
            <span>Singularity Shift Ltd</span>
            <small>Frontier AI Systems</small>
          </div>
        </a>
        <nav className={`nav-links ${isOpen ? 'is-open' : ''}`}>
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={onClose}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="cta" href="#contact">
          Let’s talk
          <ArrowUpRight size={18} strokeWidth={1.6} />
        </a>
        <button className="nav-toggle" onClick={onToggle} aria-label="Toggle navigation">
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}

function Hero() {
  const orbitVariants = {
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1, transition: { duration: 0.9, ease: 'easeOut' } },
  };

  return (
    <section id="hero" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <motion.span className="hero-kicker" variants={fadeInUp} initial="hidden" animate="visible">
            Strategic acceleration for advanced AI teams
          </motion.span>
          <motion.h1
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            style={gradientText}
          >
            Building orchestration layers for the next wave of intelligence
          </motion.h1>
          <motion.p variants={fadeInUp} initial="hidden" animate="visible" custom={2}>
            Singularity Shift partners with frontier technology companies to design, ship, and
            operationalize AI-native products. From multi-agent control planes to resilient inference
            infrastructure, we transform ambitious ideas into dependable systems.
          </motion.p>
          <motion.div className="hero-actions" variants={fadeInUp} initial="hidden" animate="visible" custom={3}>
            <a className="btn primary" href="#products">
              Explore the platform
              <ArrowUpRight size={18} strokeWidth={1.6} />
            </a>
            <a className="btn ghost" href="#contact">
              Schedule discovery
            </a>
          </motion.div>
          <motion.ul className="trust-bar" variants={fadeInUp} initial="hidden" animate="visible" custom={4}>
            {['Agent Orchestration', 'Safety-first Automation', 'Inference at Scale'].map((item) => (
              <li key={item}>
                <Sparkles size={16} strokeWidth={1.6} />
                {item}
              </li>
            ))}
          </motion.ul>
        </div>
        <motion.div className="hero-visual" variants={orbitVariants} initial="initial" animate="animate">
          <div className="orbital-wrapper">
            <img src={orbitLogo} alt="Orbital Singularity Shift mark" />
            <motion.div
              className="floating-card"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.7 }}
            >
              <ShieldCheck size={24} />
              <div>
                <h3>Assurance Layer</h3>
                <p>Continuously monitored guardrails keep humans-in-the-loop without sacrificing speed.</p>
              </div>
            </motion.div>
            <motion.div
              className="floating-card secondary"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 0.7 }}
            >
              <Radar size={24} />
              <div>
                <h3>Live Telemetry</h3>
                <p>Unified observability across models, agents, and toolchains.</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="about">
      <div className="container about-grid">
        <GlassCard className="about-card">
          <SectionTitle
            kicker="Why Singularity Shift"
            title={
              <span>
                Operational expertise for <span style={gradientText}>mission-critical AI programs</span>
              </span>
            }
            description="Our team blends product engineering, ML research, and systems architecture. We partner with leaders to accelerate shipping, tighten feedback loops, and deploy responsibly."
          />
        </GlassCard>
        <GlassCard className="about-card">
          <ul className="pillars">
            {[{
              title: 'Integrated delivery pods',
              copy: 'Product, design, and engineering operating as a single autonomous unit aligned to outcomes.',
              icon: <Layers size={20} />,
            },
            {
              title: 'Governance baked-in',
              copy: 'We codify policy, compliance, and safety instrumentation from the earliest prototype.',
              icon: <ShieldCheck size={20} />,
            },
            {
              title: 'Evolutionary architecture',
              copy: 'Composable infrastructure that scales across clouds and chips with deterministic cost curves.',
              icon: <GitBranch size={20} />,
            }].map((pillar) => (
              <li key={pillar.title}>
                <span className="icon">{pillar.icon}</span>
                <div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.copy}</p>
                </div>
              </li>
            ))}
          </ul>
        </GlassCard>
      </div>
    </section>
  );
}

function Products() {
  const products = useMemo(
    () => [
      {
        name: 'Nova Command Plane',
        tagline: 'Multi-agent mission control for autonomous operations',
        bullets: [
          'Real-time orchestration for tool-using agents with staged approvals',
          'Embedded governance workflows and lineage tracking',
          'Adaptive skills library for cross-domain execution',
        ],
        icon: <Network size={24} />,
      },
      {
        name: 'MCP Server Suite',
        tagline: 'Model Context Protocol services with enterprise guarantees',
        bullets: [
          'High-trust connectors for proprietary systems and knowledge graphs',
          'Streaming context windows with advanced caching + chunking',
          'Golden signal dashboards and predictive autoscaling',
        ],
        icon: <CloudCog size={24} />,
      },
    ],
    [],
  );

  return (
    <section id="products" className="products">
      <div className="container">
        <SectionTitle
          kicker="Products"
          title="Operational accelerants for scale"
          description="Built to shorten the path between concept and production. Modular by design, deployable in your stack."
        />
        <div className="product-grid">
          {products.map((product, index) => (
            <GlassCard key={product.name} className="product-card">
              <motion.div className="icon-badge" custom={index} variants={fadeInUp} initial="hidden" whileInView="visible">
                {product.icon}
              </motion.div>
              <h3>{product.name}</h3>
              <p className="tagline">{product.tagline}</p>
              <ul>
                {product.bullets.map((bullet) => (
                  <li key={bullet}>
                    <ArrowUpRight size={16} />
                    {bullet}
                  </li>
                ))}
              </ul>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function Capabilities() {
  const capabilities = [
    {
      title: 'Agent systems architecture',
      description: 'Designing multi-agent ecosystems with safety primitives, escalation pathways, and dynamic coordination.',
      icon: <Workflow size={22} />,
    },
    {
      title: 'AI-enabled product delivery',
      description: 'Shaping product strategy, design, and iterative experiments to unlock validated learning cycles.',
      icon: <Code2 size={22} />,
    },
    {
      title: 'Evaluation & assurance',
      description: 'Scenario-driven eval harnesses, red-teaming, and policy instrumentation for regulated environments.',
      icon: <ShieldCheck size={22} />,
    },
    {
      title: 'Infrastructure & MLOps',
      description: 'Inference, fine-tuning, and data pipelines engineered for reproducibility across hybrid clouds.',
      icon: <Cpu size={22} />,
    },
  ];

  return (
    <section id="capabilities" className="capabilities">
      <div className="container">
        <SectionTitle
          kicker="Capabilities"
          title="Full-spectrum execution partners"
          description="From whiteboard to observability dashboards, our team embeds alongside yours to deliver outcomes."
        />
        <div className="capability-grid">
          {capabilities.map((capability) => (
            <GlassCard key={capability.title} className="capability-card">
              <span className="icon">{capability.icon}</span>
              <h3>{capability.title}</h3>
              <p>{capability.description}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function TechStack() {
  const stack = [
    {
      category: 'AI & Agents',
      items: ['OpenAI o1 & GPT-4.1', 'Anthropic Claude', 'Llama 3', 'LangChain', 'LlamaIndex'],
      icon: <Hexagon size={22} />,
    },
    {
      category: 'Orchestration',
      items: ['Modal', 'Ray', 'Temporal', 'Airflow', 'Dagster'],
      icon: <Layers size={22} />,
    },
    {
      category: 'Experience',
      items: ['React', 'Next.js', 'Tailwind', 'Framer Motion', 'Three.js'],
      icon: <Sparkles size={22} />,
    },
    {
      category: 'Data & Infra',
      items: ['Snowflake', 'Databricks', 'pgvector', 'Neon', 'AWS / GCP / Azure'],
      icon: <Globe size={22} />,
    },
  ];

  return (
    <section id="stack" className="stack">
      <div className="container">
        <SectionTitle
          kicker="Tech Stack"
          title="Composable by default"
          description="We activate the best tooling for your constraints, augmenting existing platforms with pragmatic enhancements."
        />
        <div className="stack-grid">
          {stack.map((group) => (
            <GlassCard key={group.category} className="stack-card">
              <span className="icon">{group.icon}</span>
              <h3>{group.category}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    window.alert('Thanks for reaching out! We will follow up shortly.');
  };

  return (
    <section id="contact" className="contact">
      <div className="container contact-grid">
        <GlassCard className="contact-card">
          <SectionTitle
            kicker="Partner with us"
            title="Ready to accelerate your AI roadmap?"
            description="Let’s explore your objectives and shape a path to production together. We respond within one business day."
          />
          <div className="contact-actions">
            <a className="btn primary" href="mailto:singularityshiftai@gmail.com">
              Email the founders
              <MessageCircle size={18} />
            </a>
            <p className="contact-footnote">Prefer async? Send context via the form and we’ll align a deep-dive.</p>
          </div>
        </GlassCard>
        <GlassCard className="contact-card form">
          <form onSubmit={handleSubmit}>
            <label htmlFor="name">Name</label>
            <input id="name" name="name" value={formState.name} onChange={handleChange} placeholder="Ada Lovelace" required />

            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={formState.email}
              onChange={handleChange}
              placeholder="you@company.com"
              required
            />

            <label htmlFor="message">Project vision</label>
            <textarea
              id="message"
              name="message"
              rows="4"
              value={formState.message}
              onChange={handleChange}
              placeholder="Share your goals, timelines, and where Singularity Shift can help."
              required
            />

            <button type="submit" className="btn primary full">
              Submit message
            </button>
          </form>
        </GlassCard>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <p>© {new Date().getFullYear()} Singularity Shift Ltd. Crafted with intent in London & Toronto.</p>
        <div className="footer-links">
          <a href="#hero">Back to top</a>
          <a href="mailto:singularityshiftai@gmail.com">Contact</a>
        </div>
      </div>
    </footer>
  );
}

function App() {
  const [isMenuOpen, setMenuOpen] = useState(false);

  const handleToggle = () => {
    setMenuOpen((open) => !open);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <div className={isMenuOpen ? 'menu-open' : ''}>
      <Header isOpen={isMenuOpen} onToggle={handleToggle} onClose={closeMenu} />
      <main onClick={isMenuOpen ? closeMenu : undefined}>
        <Hero />
        <About />
        <Products />
        <Capabilities />
        <TechStack />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
