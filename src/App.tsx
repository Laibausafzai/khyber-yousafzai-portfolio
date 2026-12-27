import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Code2, Layers3, Sparkles, Globe2, ExternalLink, Download, Award,
  BriefcaseBusiness, GraduationCap, Send, CheckCircle2, Monitor, Palette,
  Database, Terminal, ChevronRight
} from 'lucide-react'

const nav = ['Home', 'About', 'Skills', 'Projects', 'Certificates', 'Contact']
const projects = [
  { title: 'Portfolio Website', type: 'Frontend', year: '2026', desc: 'A clean, responsive personal portfolio concept focused on strong typography and smooth interactions.', stack: ['React', 'CSS', 'Framer Motion'], icon: Globe2, tone: 'blue' },
  { title: 'E-Commerce Concept', type: 'Frontend', year: '2026', desc: 'A modern storefront concept with product browsing, category filters and a polished shopping experience.', stack: ['HTML', 'CSS', 'JavaScript'], icon: Layers3, tone: 'purple' },
  { title: 'Task Manager', type: 'Full Stack', year: '2026', desc: 'A productivity dashboard concept for organizing tasks, tracking progress and managing daily work.', stack: ['React', 'Node.js', 'Database'], icon: Monitor, tone: 'mint' },
]
const skills = [
  { name: 'HTML & CSS', level: 'Frontend foundations', icon: Code2 },
  { name: 'JavaScript', level: 'Programming', icon: Terminal },
  { name: 'React', level: 'Frontend development', icon: Layers3 },
  { name: 'UI Design', level: 'Visual design', icon: Palette },
  { name: 'Node.js', level: 'Backend fundamentals', icon: Database },
  { name: 'Git & GitHub', level: 'Version control', icon: Github },
]
const certificates = [
  { title: 'Frontend Development', issuer: 'Demo Training Institute', date: 'Sample · 2026', code: 'DEMO-001' },
  { title: 'JavaScript Essentials', issuer: 'Demo Learning Platform', date: 'Sample · 2026', code: 'DEMO-002' },
  { title: 'Web Development Internship', issuer: 'Demo Technology Company', date: 'Sample · 2026', code: 'DEMO-003' },
]

function App() {
  const [active, setActive] = useState('Home')
  const [menuOpen, setMenuOpen] = useState(false)
  const [filter, setFilter] = useState('All')
  const [selectedCert, setSelectedCert] = useState<number | null>(null)
  const [formSent, setFormSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const goTo = (name: string) => {
    setActive(name)
    setMenuOpen(false)
    document.getElementById(name.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
  }

  const visibleProjects = filter === 'All' ? projects : projects.filter(p => p.type === filter)

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" onClick={() => goTo('Home')}>
          <span className="brand-mark">K<span>.</span></span>
          <span>KHYBER<span className="brand-light"> YOUSAFZAI</span></span>
        </a>
        <nav className="desktop-nav">
          {nav.map(item => <button key={item} className={active === item ? 'nav-link active' : 'nav-link'} onClick={() => goTo(item)}>{item}</button>)}
        </nav>
        <a className="nav-cta" href="#contact" onClick={() => setActive('Contact')}>Let's talk <ArrowUpRight size={15} /></a>
        <button className="menu-toggle" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      </header>
      <AnimatePresence>
        {menuOpen && <motion.nav className="mobile-nav" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
          {nav.map(item => <button key={item} onClick={() => goTo(item)}>{item}<ChevronRight size={16}/></button>)}
        </motion.nav>}
      </AnimatePresence>

      <main>
        <section id="home" className="hero section-wrap">
          <div className="hero-copy">
            <motion.div className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}><span className="status-dot"/> AVAILABLE FOR NEW OPPORTUNITIES <span className="demo-pill">DEMO</span></motion.div>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .08 }}>
              Building digital<br/>experiences that<br/><span className="gradient-text">feel different.</span>
            </motion.h1>
            <motion.p className="hero-intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .2 }}>
              I'm <strong>Khyber Yousafzai</strong> — a developer in the making, exploring the intersection of thoughtful design and useful technology.
            </motion.p>
            <motion.div className="hero-actions" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .3 }}>
              <button className="button button-primary" onClick={() => goTo('Projects')}>Explore my work <ArrowUpRight size={17}/></button>
              <button className="button button-ghost" onClick={() => goTo('Contact')}>Get in touch <ArrowRight size={16}/></button>
            </motion.div>
            <div className="hero-socials"><span>FIND ME ON</span><a href="#" aria-label="GitHub demo link"><Github size={17}/></a><a href="#" aria-label="LinkedIn demo link"><Linkedin size={17}/></a><a href="mailto:hello@example.com" aria-label="Email demo link"><Mail size={17}/></a><small>Social links are placeholders</small></div>
          </div>
          <motion.div className="hero-art" initial={{ opacity: 0, scale: .88, rotate: -4 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: .9, ease: 'easeOut' }}>
            <div className="art-grid"/>
            <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
            <div className="orb-core"><div className="orb-inner"><span>K<span className="orb-dot">.</span></span></div></div>
            <div className="float-chip chip-code"><Code2 size={16}/> <span>Clean code</span></div>
            <div className="float-chip chip-design"><Sparkles size={16}/> <span>Creative thinking</span></div>
            <div className="float-chip chip-stack"><Layers3 size={16}/> <span>Always learning</span></div>
            <div className="art-caption"><span>01 / INTRODUCTION</span><span>DESIGN × DEVELOPMENT</span></div>
          </motion.div>
          <button className="scroll-cue" onClick={() => goTo('About')}><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></button>
        </section>

        <section id="about" className="section-wrap content-section">
          <div className="section-heading"><span className="section-kicker">01 — A LITTLE INTRO</span><h2>More than code.<br/><span className="muted-heading">A curious mind.</span></h2></div>
          <div className="about-grid">
            <div className="about-note"><div className="note-icon"><Sparkles size={20}/></div><p className="large-note">I enjoy turning ideas into <span className="gradient-text">thoughtful digital experiences.</span></p><p className="body-muted">This is a starter portfolio concept. The biography, education and personal details below are sample content and will be replaced with Khyber's verified information.</p></div>
            <div className="about-details">
              <div className="detail-row"><span>01 / CURRENT FOCUS</span><strong>Learning web development</strong></div>
              <div className="detail-row"><span>02 / INTERESTS</span><strong>Technology · Design · Problem solving</strong></div>
              <div className="detail-row"><span>03 / EDUCATION</span><strong>Education details to be confirmed</strong></div>
              <div className="detail-row"><span>04 / LOCATION</span><strong>Location to be confirmed</strong></div>
            </div>
          </div>
        </section>

        <section id="skills" className="section-wrap content-section">
          <div className="section-heading"><span className="section-kicker">02 — THE TOOLKIT</span><h2>Skills & <span className="muted-heading">technologies.</span></h2><p className="section-sub">A sample skills set for layout demonstration. Actual proficiency will be updated after confirmation.</p></div>
          <div className="skills-grid">{skills.map((skill, i) => { const Icon = skill.icon; return <motion.div className="skill-card" key={skill.name} whileHover={{ y: -5 }} transition={{ duration: .2 }}><div className="skill-icon"><Icon size={21}/></div><div><h3>{skill.name}</h3><p>{skill.level}</p></div><span className="skill-index">0{i+1}</span></motion.div> })}</div>
        </section>

        <section id="projects" className="section-wrap content-section">
          <div className="section-heading heading-row"><div><span className="section-kicker">03 — SELECTED WORK</span><h2>Things I've <span className="muted-heading">built.</span></h2><p className="section-sub">Concept projects shown for presentation only.</p></div><div className="filter-tabs">{['All','Frontend','Full Stack'].map(f => <button key={f} className={filter === f ? 'filter active-filter' : 'filter'} onClick={() => setFilter(f)}>{f}</button>)}</div></div>
          <div className="projects-grid">{visibleProjects.map((p, i) => { const Icon = p.icon; return <motion.article layout className={`project-card ${p.tone}`} key={p.title} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}><div className="project-visual"><div className="visual-window"><div className="window-bar"><i/><i/><i/><span>PROJECT PREVIEW</span></div><div className="window-content"><div className="visual-symbol"><Icon size={40}/></div><div className="visual-lines"><b/><b/><b/></div><div className="visual-mini-grid"><i/><i/><i/></div></div></div><span className="project-number">0{i+1}</span></div><div className="project-info"><div className="project-meta"><span>{p.type}</span><span>{p.year} · DEMO</span></div><h3>{p.title}</h3><p>{p.desc}</p><div className="tag-list">{p.stack.map(t => <span key={t}>{t}</span>)}</div><a href="#contact" onClick={() => setActive('Contact')} className="project-link">Discuss a similar project <ArrowUpRight size={16}/></a></div></motion.article> })}</div>
        </section>

        <section id="experience" className="section-wrap content-section">
          <div className="section-heading"><span className="section-kicker">04 — THE JOURNEY</span><h2>Experience & <span className="muted-heading">learning.</span></h2></div>
          <div className="timeline"><div className="timeline-line"/><div className="timeline-item"><div className="timeline-dot"><BriefcaseBusiness size={16}/></div><div className="timeline-content"><span className="timeline-date">SAMPLE ENTRY · DATE TO CONFIRM</span><h3>Web Development Intern</h3><p className="timeline-org">Demo Organization <span>· Placeholder</span></p><p className="body-muted">This entry is illustrative only. Replace it with verified organization, role, dates and responsibilities—or remove it if not applicable.</p></div></div><div className="timeline-item"><div className="timeline-dot"><GraduationCap size={17}/></div><div className="timeline-content"><span className="timeline-date">EDUCATION · TO CONFIRM</span><h3>Academic background</h3><p className="timeline-org">Institution and qualification to be added</p><p className="body-muted">Education details will be added after Khyber reviews this concept.</p></div></div></div>
        </section>

        <section id="certificates" className="section-wrap content-section">
          <div className="section-heading"><span className="section-kicker">05 — MILESTONES</span><h2>Learning & <span className="muted-heading">certificates.</span></h2><p className="section-sub">Sample cards only — no real certificate claims.</p></div>
          <div className="cert-grid">{certificates.map((cert, i) => <button className="cert-card" key={cert.code} onClick={() => setSelectedCert(i)}><div className="cert-top"><div className="cert-icon"><Award size={23}/></div><span className="demo-pill">DEMO</span></div><h3>{cert.title}</h3><p>{cert.issuer}</p><div className="cert-bottom"><span>{cert.date}</span><span>Preview <ArrowUpRight size={14}/></span></div></button>)}</div>
        </section>

        <section id="contact" className="section-wrap content-section contact-section">
          <div className="contact-panel"><div className="contact-copy"><span className="section-kicker">06 — YOUR TURN</span><h2>Have an idea?<br/><span className="gradient-text">Let's make it real.</span></h2><p className="body-muted">This is a demo contact form. It does not send an email yet; email delivery will be connected in the backend phase.</p><div className="contact-email"><Mail size={18}/><span>hello@example.com</span><small>Placeholder email</small></div></div><form className="contact-form" onSubmit={e => { e.preventDefault(); setFormSent(true) }}><label>Your name<input required value={form.name} onChange={e => setForm({...form, name:e.target.value})} placeholder="Name"/></label><label>Email address<input required type="email" value={form.email} onChange={e => setForm({...form, email:e.target.value})} placeholder="you@example.com"/></label><label>Your message<textarea required rows={4} value={form.message} onChange={e => setForm({...form, message:e.target.value})} placeholder="Tell me about your idea..."/></label><button className="button button-primary submit-button" type="submit">Send demo message <Send size={16}/></button>{formSent && <p className="form-feedback"><CheckCircle2 size={16}/> Demo submitted locally. No email was sent.</p>}</form></div>
        </section>
      </main>

      <footer className="footer section-wrap"><a className="brand" href="#home" onClick={() => goTo('Home')}><span className="brand-mark">K<span>.</span></span><span>KHYBER<span className="brand-light"> YOUSAFZAI</span></span></a><span>DESIGNED AS A PORTFOLIO CONCEPT · 2026</span><button onClick={() => window.scrollTo({top:0,behavior:'smooth'})}>BACK TO TOP ↑</button></footer>

      <AnimatePresence>{selectedCert !== null && <motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={() => setSelectedCert(null)}><motion.div className="cert-modal" initial={{y:20,scale:.96}} animate={{y:0,scale:1}} exit={{y:20,scale:.96}} onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setSelectedCert(null)}><X size={19}/></button><div className="modal-award"><Award size={36}/></div><span className="demo-pill">DEMO CERTIFICATE</span><h3>{certificates[selectedCert].title}</h3><p>{certificates[selectedCert].issuer}</p><div className="certificate-stamp">SAMPLE PREVIEW<br/><strong>{certificates[selectedCert].code}</strong></div><p className="modal-note">Illustrative placeholder. Replace with an authentic certificate after approval.</p></motion.div></motion.div>}</AnimatePresence>
      <div className="demo-ribbon">PORTFOLIO CONCEPT · DEMO CONTENT</div>
    </div>
  )
}

export default App
