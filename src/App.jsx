import { useEffect, useRef, useState } from 'react'
import { config as c } from './config'
import Modal from './Modal'
import Icon from './Icon'

const NAV = ['Home', 'Projects', 'Certificates', 'Hackathons', 'Contact']
const THEMES = [
  { id: 'red', label: 'Red', hex: '#FE1D37' },
  { id: 'blue', label: 'Blue', hex: '#093E78' },
  { id: 'pink', label: 'Baby Pink', hex: '#F4C2C2' },
  { id: 'lime', label: 'Lime Green', hex: '#C5F231' },
]
const LEGACY_THEMES = { day: 'red', night: 'blue' }
const VALID_THEMES = new Set(THEMES.map((t) => t.id))
const LOGO = {
  red: '/images/logo.png',
  blue: '/images/logo-blue.png',
  pink: '/images/logo-pink.png',
  lime: '/images/logo-lime.png',
}
const getInitialTheme = () => {
  const saved = localStorage.getItem('dv-theme')
  const mapped = LEGACY_THEMES[saved] || saved
  return VALID_THEMES.has(mapped) ? mapped : 'red'
}
const sid = (n) => n.toLowerCase()

function Socials() {
  return (
    <div className="socials">
      {Object.entries(c.socials).map(([k, u]) =>
        u ? <a key={k} href={u} target="_blank" rel="noreferrer" aria-label={k}><Icon n={k} /></a>
          : <span key={k} aria-disabled="true" title="Add this URL in src/config.js"><Icon n={k} /></span>)}
    </div>
  )
}

function Resume({ className = 'btn ghost' }) {
  return <a className={className} href={c.resume} download>Download Resume <Icon n="download" size={16} /></a>
}

function Heading({ title, sub }) {
  return <div className="heading reveal"><h2>{title}</h2><p>{sub}</p></div>
}

function StatusBadge({ id, status }) {
  if (!status) return null
  const isPrize = id === 'second-prize-technical-web-developing'
  return (
    <span className={'status-badge' + (isPrize ? ' prize' : '')}>
      {isPrize && <Icon n="trophy" size={14} />}
      {status}
    </span>
  )
}

function Thumb({ p, big, icon, label }) {
  const [broken, setBroken] = useState(false)
  useEffect(() => setBroken(false), [p.image])
  const title = p.name || p.title || 'Item'
  const alt = icon ? `${title} certificate` : title
  if (p.image && !broken) {
    return <img src={p.image} alt={alt} width={800} height={500} loading="lazy" onError={() => setBroken(true)} />
  }
  if (icon) {
    return (
      <div className={'thumb ph' + (big ? ' big' : '')} role="img" aria-label={alt}>
        <Icon n={icon} size={big ? 44 : 34} />
        <small>{label || title}</small>
      </div>
    )
  }
  return <div className={'thumb' + (big ? ' big' : '')} aria-label={title + ' (add an image in config.js)'}><span>{title.split(' ').map((w) => w[0]).join('')}</span></div>
}

function Lightbox({ item, icon, zoom, onToggleZoom }) {
  const [broken, setBroken] = useState(false)
  useEffect(() => setBroken(false), [item?.image])
  const title = item.name || item.title || 'Certificate'
  const alt = `${title} certificate`
  if (!item.image || broken) {
    return (
      <div className="pimg big contain">
        <div className="thumb ph big" role="img" aria-label={alt}>
          <Icon n={icon} size={44} />
          <small>Image not found: {item.image}</small>
        </div>
      </div>
    )
  }
  return (
    <div className="lightbox">
      <div className={'lightbox-scroll' + (zoom ? ' zoomed' : '')}>
        <button type="button" className="lightbox-btn" onClick={onToggleZoom} aria-label={zoom ? 'Reset certificate image size' : 'Click to enlarge certificate image'}>
          <img src={item.image} alt={alt} width={1200} height={850} loading="lazy" onError={() => setBroken(true)} />
        </button>
      </div>
      <div className="lightbox-bar">
        <small className="muted">{zoom ? 'Scroll or pinch to inspect · click image to fit' : 'Click image to enlarge'}</small>
        <button type="button" className="btn ghost sm" onClick={onToggleZoom}>
          <Icon n="zoom" size={15} /> {zoom ? 'Fit to view' : 'Enlarge'}
        </button>
      </div>
    </div>
  )
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme)
  const [themeMenu, setThemeMenu] = useState(false)
  const [active, setActive] = useState('home')
  const [menu, setMenu] = useState(false)
  const [about, setAbout] = useState(false)
  const [proj, setProj] = useState(null)
  const [cert, setCert] = useState(null)
  const [hack, setHack] = useState(null)
  const [zoom, setZoom] = useState(false)
  const [copied, setCopied] = useState('')
  const copyTimer = useRef(null)
  const [cat, setCat] = useState('All')
  const [certCat, setCertCat] = useState('All')
  const [top, setTop] = useState(false)
  const bar = useRef(null)
  const themeRef = useRef(null)
  const [f, setF] = useState({ name: '', email: '', subject: '', message: '' })
  const [err, setErr] = useState({})
  const [status, setStatus] = useState(null)
  const [sending, setSending] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('dv-theme', theme)
  }, [theme])

  useEffect(() => {
    Object.values(LOGO).forEach((src) => { const i = new Image(); i.src = src })
  }, [])

  const logoSrc = LOGO[theme] || LOGO.red

  useEffect(() => {
    if (!themeMenu) return
    const onDown = (e) => {
      if (themeRef.current && !themeRef.current.contains(e.target)) setThemeMenu(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setThemeMenu(false)
    }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [themeMenu])

  // reveal-once + active section (IntersectionObserver)
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }), { threshold: 0.12 })
    document.querySelectorAll('.reveal:not(.in)').forEach((el) => io.observe(el))
    return () => io.disconnect()
  })
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    NAV.forEach((n) => io.observe(document.getElementById(sid(n))))
    return () => io.disconnect()
  }, [])

  // one rAF-throttled scroll handler: progress bar, parallax, back-to-top
  useEffect(() => {
    let raf = 0
    const run = () => {
      raf = 0
      const y = window.scrollY, h = document.documentElement.scrollHeight - innerHeight
      bar.current.style.transform = `scaleX(${h > 0 ? y / h : 0})`
      document.documentElement.style.setProperty('--py', Math.min(y, 800) + '')
      setTop(y > 500)
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(run) }
    addEventListener('scroll', on, { passive: true }); run()
    return () => removeEventListener('scroll', on)
  }, [])

  useEffect(() => { setZoom(false) }, [cert, hack])
  useEffect(() => {
    setCopied('')
    return () => clearTimeout(copyTimer.current)
  }, [proj])

  async function copyText(kind, value) {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value)
      } else {
        const ta = document.createElement('textarea')
        ta.value = value
        ta.setAttribute('readonly', '')
        ta.style.position = 'fixed'
        ta.style.opacity = '0'
        document.body.appendChild(ta)
        ta.select()
        document.execCommand('copy')
        document.body.removeChild(ta)
      }
      setCopied(kind)
      clearTimeout(copyTimer.current)
      copyTimer.current = setTimeout(() => setCopied(''), 2200)
    } catch {
      setCopied('')
    }
  }

  const go = (id) => { setMenu(false); setThemeMenu(false); document.getElementById(id)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }) }
  const cats = ['All', ...new Set(c.projects.map((p) => p.category))]
  const list = c.projects.filter((p) => cat === 'All' || p.category === cat)
  const certCats = ['All', ...new Set(c.certificates.map((x) => x.category))]
  const certList = c.certificates.filter((x) => certCat === 'All' || x.category === certCat)

  async function submit(e) {
    e.preventDefault()
    if (sending) return
    const er = {}
    if (!f.name.trim()) er.name = 'Enter your name'
    if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) er.email = 'Enter a valid email'
    if (!f.subject.trim()) er.subject = 'Enter a subject'
    if (f.message.trim().length < 10) er.message = 'Write at least 10 characters'
    setErr(er); setStatus(null)
    if (Object.keys(er).length) return
    // Uses VITE_FORM_ENDPOINT when set; otherwise FormSubmit (free, no signup) delivers
    // submissions straight to the portfolio email address.
    const ep = import.meta.env.VITE_FORM_ENDPOINT?.trim() || `https://formsubmit.co/${c.email}`
    const payload = {
      name: f.name.trim(),
      email: f.email.trim(),
      subject: f.subject.trim(),
      message: f.message.trim(),
      _subject: `Portfolio Contact: ${f.subject.trim()}`,
      _template: 'table',
      _captcha: 'false',
    }
    const mailto = `mailto:${c.email}?subject=${encodeURIComponent('Portfolio Contact: ' + payload.subject)}&body=${encodeURIComponent(`${payload.message}\n\nFrom: ${payload.name} <${payload.email}>`)}`
    setSending(true)
    try {
      const body = new URLSearchParams()
      Object.entries(payload).forEach(([k, v]) => body.append(k, v))
      const ctrl = new AbortController()
      const timer = setTimeout(() => ctrl.abort(), 15000)
      let r
      try {
        r = await fetch(ep, { method: 'POST', body, headers: { Accept: 'application/json' }, signal: ctrl.signal })
      } finally {
        clearTimeout(timer)
      }
      const text = await r.text().catch(() => '')
      let data = null
      try { data = JSON.parse(text) } catch { /* FormSubmit answers with HTML */ }
      if (!r.ok || data?.ok === false || data?.success === false || data?.success === 'false') {
        throw new Error(data?.error || data?.message || `Request failed (${r.status})`)
      }
      setStatus({ ok: true, t: 'Message sent. Thank you!' }); setF({ name: '', email: '', subject: '', message: '' })
    } catch (ex) {
      // If the form service is unreachable, fall back to the visitor's email app.
      setStatus({ ok: false, t: `Automatic sending failed. Please send it from your email app to ${c.email} instead.`, mailto })
      window.location.href = mailto
    } finally {
      setSending(false)
    }
  }
  const field = (k, label, area) => (
    <label className="fld">{label}
      {area ? <textarea rows="5" value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} aria-invalid={!!err[k]} />
        : <input type={k === 'email' ? 'email' : 'text'} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} aria-invalid={!!err[k]} />}
      {err[k] && <em>{err[k]}</em>}
    </label>
  )

  return (
    <>
      <div className="progress" ref={bar} />
      <header className="nav">
        <a href="#home" className="logo" aria-label="DEV_VERSE home" onClick={(e) => { e.preventDefault(); go('home') }}><img src={logoSrc} alt="DEV_VERSE" width="127" height="74" /></a>
        <nav className={menu ? 'open' : ''} aria-label="Main">
          {NAV.map((n) => <a key={n} href={'#' + sid(n)} className={active === sid(n) ? 'on' : ''} onClick={(e) => { e.preventDefault(); go(sid(n)) }}>{n}</a>)}
        </nav>
        <div className="nav-r">
          <div className="theme-wrap" ref={themeRef}>
            <button
              type="button"
              className="icon-btn"
              onClick={() => setThemeMenu((o) => !o)}
              aria-label="Choose theme color"
              aria-haspopup="menu"
              aria-expanded={themeMenu}
            >
              <Icon n={theme === 'blue' ? 'moon' : 'sun'} />
            </button>
            {themeMenu && (
              <div className="theme-pop" role="menu" aria-label="Theme color options">
                {THEMES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    role="menuitemradio"
                    aria-checked={theme === t.id}
                    className={'theme-opt' + (theme === t.id ? ' on' : '')}
                    onClick={() => { setTheme(t.id); setThemeMenu(false) }}
                  >
                    <span className="theme-dot" style={{ background: t.hex }} aria-hidden="true" />
                    <span className="theme-lbl">{t.label}</span>
                    {theme === t.id && <Icon n="check" size={16} />}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button className="btn ghost talk" onClick={() => go('contact')}>Let's Talk <Icon n="arrow" size={16} /></button>
          <button className="icon-btn burger" onClick={() => { setThemeMenu(false); setMenu(!menu) }} aria-label="Menu" aria-expanded={menu}><Icon n="menu" /></button>
        </div>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="glow" /><i className="cube c1" /><i className="cube c2" /><i className="cube c3" />
          <div className="hero-l">
            <span className="badge reveal">👋 Welcome to my <b>Portfolio</b> <u /></span>
            <h1 className="reveal">Hi, I'm<br /><em>{c.name}</em></h1>
            <p className="role reveal">{c.tagline}</p>
            <p className="intro reveal">{c.intro} 🚀</p>
            <div className="row reveal">
              <button className="btn solid" onClick={() => setAbout(true)}><Icon n="user" size={16} /> About Me <Icon n="arrow" size={16} /></button>
              <a className="play-link" href={c.altPortfolio} target="_blank" rel="noreferrer" aria-label="Play scrolling-animation portfolio: Selvamuthu V - The Series (opens in new tab)" title="Play scrolling-animation portfolio (opens in new tab)">
                <img src="/images/selva-series.svg" alt="" width="30" height="30" />
                <span className="play-badge" aria-hidden="true"><Icon n="play" size={11} /></span>
              </a>
              <Resume />
            </div>
            <div className="reveal"><Socials /></div>
          </div>
          <div className="hero-r"><div className="ring" /><img src={c.photo} alt={c.name} fetchpriority="high" /></div>
          <button className="scroll-ind" onClick={() => go('projects')} aria-label="Scroll down"><span>Scroll Down</span><Icon n="down" size={16} /></button>
          <div className="features">
            {c.features.map(([ic, t, s], i) => (
              <div key={t} className="card feat reveal" style={{ '--d': i * 90 + 'ms' }}><Icon n={ic} size={30} /><div><b>{t}</b><small>{s}</small></div></div>
            ))}
          </div>
        </section>

        <section id="projects" className="sec">
          <Heading title="My Projects" sub="A showcase of my work" />
          <div className="chips reveal">{cats.map((k) => <button key={k} className={'chip' + (cat === k ? ' on' : '')} onClick={() => setCat(k)}>{k}</button>)}</div>
          <div className="grid">
            {list.map((p, i) => (
              <article key={p.id} className="card proj reveal" style={{ '--d': i * 90 + 'ms' }} tabIndex="0" role="button" onClick={() => setProj(p)} onKeyDown={(e) => e.key === 'Enter' && setProj(p)}>
                <div className="pimg"><Thumb p={p} /></div>
                <div className="pbody">
                  {p.status ? (
                    <div className="meta-row">
                      <small className="cat">{p.category}</small>
                      <StatusBadge id={p.id} status={p.status} />
                    </div>
                  ) : <small className="cat">{p.category}</small>}
                  <h3>{p.name}</h3><p>{p.short}</p>
                  {p.demoCredentials && <p className="item-meta"><strong>Demo Login:</strong> Credentials available in View Details</p>}
                  <div className="tags">{p.tech.length ? p.tech.map((t) => <span key={t}>{t}</span>) : <span>Add tech in config.js</span>}</div>
                  <div className="row" onClick={(e) => e.stopPropagation()}>
                    <button className="btn solid sm" onClick={() => setProj(p)}>View Details</button>
                    {p.github !== null && (p.github ? <a className="btn ghost sm" href={p.github} target="_blank" rel="noreferrer">GitHub</a> : <button className="btn ghost sm" disabled>GitHub</button>)}
                    {p.demo ? <a className={'btn sm ' + (p.demoCredentials ? 'solid' : 'ghost')} href={p.demo} target="_blank" rel="noreferrer">Live Demo{p.demoCredentials && <Icon n="arrow" size={14} />}</a> : <button className="btn ghost sm" disabled>Live Demo</button>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="certificates" className="sec">
          <Heading title="Certificates" sub="Verified awards, internships, workshops, and academic competitions" />
          <div className="chips reveal">{certCats.map((k) => <button key={k} className={'chip' + (certCat === k ? ' on' : '')} onClick={() => setCertCat(k)}>{k}</button>)}</div>
          <div className="grid">
            {certList.map((item, i) => (
              <article key={`${certCat}-${item.id}`} className="card proj reveal" style={{ '--d': i * 70 + 'ms' }} tabIndex="0" role="button" onClick={() => setCert(item)} onKeyDown={(e) => e.key === 'Enter' && setCert(item)}>
                <div className="pimg contain"><Thumb p={item} icon="award" label="Certificate image unavailable" /></div>
                <div className="pbody">
                  <div className="meta-row">
                    <small className="cat">{item.category}</small>
                    <StatusBadge id={item.id} status={item.status} />
                  </div>
                  <h3>{item.title}</h3>
                  <p className="muted">{item.issuer}</p>
                  {item.date && <p className="muted"><small>{item.date}</small></p>}
                  <div className="row" onClick={(e) => e.stopPropagation()}>
                    <button className="btn solid sm" onClick={() => setCert(item)}>View Certificate</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="hackathons" className="sec">
          <Heading title="Hackathons" sub="National-level hackathons and collaborative sprints" />
          <div className="grid">
            {c.hackathons.map((item, i) => (
              <article key={item.id} className="card proj reveal" style={{ '--d': i * 90 + 'ms' }} tabIndex="0" role="button" onClick={() => setHack(item)} onKeyDown={(e) => e.key === 'Enter' && setHack(item)}>
                <div className="pimg contain"><Thumb p={item} icon="trophy" label="Hackathon certificate unavailable" /></div>
                <div className="pbody">
                  <div className="meta-row">
                    <StatusBadge id={item.id} status={item.status} />
                  </div>
                  <h3>{item.name}</h3>
                  <p className="muted">{item.organizer}</p>
                  {item.date && <p className="muted"><small>{item.date}</small></p>}
                  {item.team && <p className="item-meta"><strong>Team:</strong> {item.team}</p>}
                  {item.problemStatement && <p className="item-meta"><strong>Problem Statement:</strong> {item.problemStatement}</p>}
                  {item.idea && <p className="item-meta"><strong>Idea:</strong> {item.idea}</p>}
                  <p className="item-meta"><strong>Project:</strong> {item.project || <span className="muted">to be added</span>}</p>
                  <div className="row" onClick={(e) => e.stopPropagation()}>
                    <button className="btn solid sm" onClick={() => setHack(item)}>View Details</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="sec">
          <Heading title="Contact" sub="Let's build something together" />
          <div className="contact">
            <div className="card pad reveal">
              <h3>Get in touch</h3>
              <p className="muted">Email: {c.email ? <a href={`mailto:${c.email}`}>{c.email}</a> : 'add your email in src/config.js'}</p>
              {c.location && <p className="muted">Location: {c.location}</p>}
              {c.phone && <p className="muted">Phone: {c.phone}</p>}
              <Socials />
            </div>
            <form className="card pad reveal" onSubmit={submit} noValidate>
              {field('name', 'Name')}{field('email', 'Email')}{field('subject', 'Subject')}{field('message', 'Message', true)}
              <button className="btn solid" type="submit" disabled={sending}>{sending ? 'Sending...' : 'Send Message'}</button>
              {status && <p role="status" className={'status ' + (status.ok ? 'ok' : 'bad')}>{status.t}{status.mailto && <> <a href={status.mailto}>Open email app</a></>}</p>}
            </form>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="logo"><img src={logoSrc} alt="DEV_VERSE logo" width="127" height="74" /></div>
        <nav aria-label="Footer">{NAV.map((n) => <a key={n} href={'#' + sid(n)} onClick={(e) => { e.preventDefault(); go(sid(n)) }}>{n}</a>)}</nav>
        <Socials />
        <p>© {new Date().getFullYear()} {c.name} · Built with ❤️</p>
      </footer>

      {top && <button className="to-top" onClick={() => go('home')} aria-label="Back to top"><Icon n="up" /></button>}

      <Modal open={about} onClose={() => setAbout(false)} label="About Me" wide>
        <div className="about">
          <aside><img src={c.photo} alt={c.name} /><h3>{c.name}</h3><p className="muted">{c.role}</p><Socials /><Resume className="btn ghost sm" /></aside>
          <div>
            <h2>About Me</h2><p>{c.about}</p>
            <div className="card pad">
              <b>Education</b>
              <p>
                <strong>{c.education.degree}</strong><br />
                <span className="muted">{c.education.school}<br />{c.education.years}<br />{c.education.place}</span>
              </p>
            </div>
            <div className="card pad">
              <b>Skills</b>
              {Object.entries(c.skills).map(([group, items]) => (
                <div key={group} className="skill-group">
                  <small className="skill-cat">{group}</small>
                  <div className="tags">{items.map((s) => <span key={s.n}>{s.n}</span>)}</div>
                </div>
              ))}
            </div>
            <div className="stats">{c.stats.map((s) => <div key={s.label}><b>{s.value}</b><small>{s.label}</small></div>)}</div>
          </div>
        </div>
      </Modal>

      <Modal open={!!proj} onClose={() => setProj(null)} label={proj?.name || 'Project'} wide>
        {proj && (
          <div className="pd">
            <div className="pimg big"><Thumb p={proj} big /></div>
            <h2>{proj.name}</h2>
            {proj.status ? (
              <div className="meta-row">
                <small className="cat">{proj.category}</small>
                <StatusBadge id={proj.id} status={proj.status} />
              </div>
            ) : <small className="cat">{proj.category}</small>}
            {proj.overview && <><h4>Overview</h4><p>{proj.overview}</p></>}
            {proj.problem && <><h4>Problem</h4><p>{proj.problem}</p></>}
            {proj.solution && <><h4>Solution</h4><p>{proj.solution}</p></>}
            {proj.features?.length > 0 && <><h4>Key features</h4><ul>{proj.features.map((x) => <li key={x}>{x}</li>)}</ul></>}
            {proj.architecture?.length > 0 && (
              <>
                <h4>System Architecture</h4>
                <div className="arch-flow" role="img" aria-label={proj.architecture.join(' to ')}>
                  {proj.architecture.map((step, idx) => (
                    <span key={step} className="arch-step">
                      {idx > 0 && <span className="arch-arr" aria-hidden="true">→</span>}
                      <b>{step}</b>
                    </span>
                  ))}
                </div>
              </>
            )}
            <h4>{proj.hardware?.length ? 'Software Technologies' : 'Technologies'}</h4><div className="tags">{proj.tech.length ? proj.tech.map((t) => <span key={t}>{t}</span>) : <span>Add tech in config.js</span>}</div>
            {proj.hardware?.length > 0 && (
              <>
                <h4>Hardware Technologies</h4>
                <div className="tags">{proj.hardware.map((h) => <span key={h}>{h}</span>)}</div>
                {proj.firmware && <p className="item-meta">{proj.firmware}</p>}
              </>
            )}
            {proj.images?.length > 0 && (
              <>
                <h4>Project Media & Setup</h4>
                <div className="media-slots">
                  {proj.images.map((m) => (
                    <div key={m.label} className="media-slot">
                      <strong>{m.label}</strong>
                      <small className="muted">{m.note}</small>
                    </div>
                  ))}
                </div>
              </>
            )}
            {proj.demoCredentials && (
              <div className="demo-box">
                <div className="demo-head">
                  <h4>Demo Login Credentials</h4>
                  {copied && (
                    <span role="status" className="copy-ok">
                      <Icon n="check" size={14} />{' '}
                      {copied === 'email' ? 'Email copied!' : copied === 'password' ? 'Password copied!' : 'All credentials copied!'}
                    </span>
                  )}
                </div>
                <p className="muted demo-sub">Dedicated public demo account (read-only access).</p>
                <div className="demo-rows">
                  <div className="demo-row">
                    <span className="demo-k">Demo Email</span>
                    <code className="demo-v">{proj.demoCredentials.email}</code>
                    <button type="button" className="btn ghost sm" onClick={() => copyText('email', proj.demoCredentials.email)}>
                      <Icon n={copied === 'email' ? 'check' : 'copy'} size={14} /> {copied === 'email' ? 'Copied' : 'Copy Email'}
                    </button>
                  </div>
                  <div className="demo-row">
                    <span className="demo-k">Demo Password</span>
                    <code className="demo-v">{proj.demoCredentials.password}</code>
                    <button type="button" className="btn ghost sm" onClick={() => copyText('password', proj.demoCredentials.password)}>
                      <Icon n={copied === 'password' ? 'check' : 'copy'} size={14} /> {copied === 'password' ? 'Copied' : 'Copy Password'}
                    </button>
                  </div>
                </div>
                <div className="demo-actions">
                  <button
                    type="button"
                    className="btn ghost sm"
                    onClick={() => copyText('all', `Demo Email: ${proj.demoCredentials.email}\nDemo Password: ${proj.demoCredentials.password}`)}
                  >
                    <Icon n={copied === 'all' ? 'check' : 'copy'} size={14} /> {copied === 'all' ? 'Copied All' : 'Copy All'}
                  </button>
                </div>
              </div>
            )}
            <div className="row">
              {proj.github !== null && (proj.github ? <a className="btn solid sm" href={proj.github} target="_blank" rel="noreferrer">GitHub</a> : <button className="btn ghost sm" disabled>GitHub not added</button>)}
              {proj.demo ? <a className={'btn solid' + (proj.demoCredentials ? '' : ' sm')} href={proj.demo} target="_blank" rel="noreferrer">Live Demo{proj.demoCredentials && <Icon n="arrow" size={16} />}</a> : <button className="btn ghost sm" disabled>Live demo not added</button>}
            </div>
          </div>
        )}
      </Modal>

      <Modal open={!!cert} onClose={() => setCert(null)} label={cert?.title || 'Certificate'} wide>
        {cert && (
          <div className="pd">
            <Lightbox item={cert} icon="award" zoom={zoom} onToggleZoom={() => setZoom((z) => !z)} />
            <div className="meta-row">
              <small className="cat">{cert.category}</small>
              <StatusBadge id={cert.id} status={cert.status} />
            </div>
            <h2>{cert.title}</h2>
            <p className="muted">{cert.issuer}</p>
            {cert.date && <p className="item-meta"><strong>Date:</strong> {cert.date}</p>}
            {cert.certId && <p className="item-meta"><strong>Certificate ID:</strong> {cert.certId}</p>}
            {cert.description && <p className="item-meta">{cert.description}</p>}
            <div className="row">
              {cert.pdf && <a className="btn solid sm" href={cert.pdf} download><Icon n="download" size={16} /> Download PDF</a>}
            </div>
          </div>
        )}
      </Modal>

      <Modal open={!!hack} onClose={() => setHack(null)} label={hack?.name || 'Hackathon'} wide>
        {hack && (
          <div className="pd">
            <Lightbox item={hack} icon="trophy" zoom={zoom} onToggleZoom={() => setZoom((z) => !z)} />
            <div className="meta-row">
              <StatusBadge id={hack.id} status={hack.status} />
            </div>
            <h2>{hack.name}</h2>
            <p className="muted">{hack.organizer}</p>
            {hack.date && <p className="item-meta"><strong>Date:</strong> {hack.date}</p>}
            {hack.venue && <p className="item-meta"><strong>Venue:</strong> {hack.venue}</p>}
            {hack.team && <p className="item-meta"><strong>Team:</strong> {hack.team}</p>}
            {hack.problemStatement && <p className="item-meta"><strong>Problem Statement:</strong> {hack.problemStatement}</p>}
            {hack.idea && <p className="item-meta"><strong>Idea:</strong> {hack.idea}</p>}
            <p className="item-meta"><strong>Project:</strong> {hack.project || 'to be added'}</p>
            {hack.certId && <p className="item-meta"><strong>Certificate ID:</strong> {hack.certId}</p>}
            <div className="row">
              {hack.pdf && <a className="btn solid sm" href={hack.pdf} download><Icon n="download" size={16} /> Download PDF</a>}
            </div>
          </div>
        )}
      </Modal>
    </>
  )
}
