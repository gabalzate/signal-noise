import { StrictMode, useEffect, useLayoutEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Cover, IssueIndex } from './Cover'
import { Icon, Wave, Wordmark } from './Identity'
import { stories, storyHref } from './issue'
import { Reader } from './Reader'
import './style.css'

function Header({ home }: { home: boolean }) {
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark')

  function changeTheme() {
    const theme = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('sn.theme', theme) } catch { /* still works without storage */ }
    setDark(!dark)
  }

  return (
    <header className="site-header frame">
      <a className="flex items-center home-link" href="#/">
        <span className="sr-only">Signal / Noise cover </span>
        {home ? <><Wave /><span className="mono">Issue 001</span><span className="date mono">Oct 2026</span></> : <Wordmark />}
      </a>
      <span className="tagline mono">Independent journal of technology &amp; culture</span>
      <nav className="flex items-center" aria-label="Main navigation">
        <a className="inline-flex items-center" href="#/index"><Icon name="grid" size={16} />Index</a>
        <a href="#/about">About</a>
        <button type="button" className="theme inline-flex items-center justify-end" aria-label="Dark mode" title={dark ? 'Light mode' : 'Dark mode'} aria-pressed={dark} onClick={changeTheme}>
          <Icon name="theme" size={23} />
        </button>
      </nav>
    </header>
  )
}

function About() {
  return (
    <section className="page frame">
      <p className="eyebrow"><span className="square" />About the journal</p>
      <h1>Who’s on the <em>other end?</em></h1>
      <div className="about-grid">
        <div>
          <p>SIGNAL / NOISE is an independent journal about technology and culture. We follow the human stories behind the systems we use every day.</p>
          <p>Our first issue begins with a broken tape deck and the search for a stranger. Along the way we visit a cable landing, borrow a voice, and spend a last evening in an internet café.</p>
          <a className="cta inline-flex items-center" href="#/index">Explore the issue <Icon name="arrow" /></a>
        </div>
        <aside>
          <h2 className="eyebrow">Colophon &nbsp; / &nbsp; Issue 001</h2>
          <p>October 2026 · Six stories</p>
          <p>Set in Newsreader, Source Serif 4, Inter and IBM Plex Mono. Custom masthead lettering.</p>
          <p>A fictional publication for the Helmcode Design Challenge. Stories, bylines and illustrations were made with AI for this edition.</p>
        </aside>
      </div>
    </section>
  )
}

function NotFound() {
  return (
    <section className="frame page">
      <p className="eyebrow"><span className="square" />404 / Page not found</p>
      <h1>Lost in the <em>noise.</em></h1>
      <a href="#/" className="cta inline-flex items-center">Return to cover <Icon name="arrow" /></a>
    </section>
  )
}

function Footer() {
  return (
    <footer className="frame flex items-center justify-between">
      <a href="#/" className="footer-home" aria-label="Signal / Noise cover"><Wordmark /></a>
      <a href="#/index" className="mono">Issue index</a>
      <a href="#/about" className="mono">About</a>
      <button type="button" className="mono flex items-center gap-2" onClick={() => {
        document.getElementById('main')?.focus({ preventScroll: true })
        window.scrollTo({top: 0, behavior: prefersReduced() ? 'instant' : 'smooth'})
      }}>Back to top <Icon name="arrow" size={16} className="-rotate-90" /></button>
    </footer>
  )
}

const prefersReduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const isHome = (path: string) => path === '#/' || path === '#/index'

type Position = { y: number, focus?: string }
type Visit = { path: string, previous?: Position, smooth?: boolean }

function App() {
  const [visit, setVisit] = useState<Visit>({path: location.hash || '#/'})
  const {path, previous, smooth} = visit
  const [slide, setSlide] = useState(0)
  const [list, setList] = useState(false)
  const home = isHome(path)
  const article = stories.find(story => storyHref(story) === path)
  const about = path === '#/about'

  useEffect(() => {
    // Fragment routes keep shared article URLs valid under any Pages project path.
    history.scrollRestoration = 'manual'
    function follow(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="#/"]') : null
      if (!link) return
      event.preventDefault()
      const next = link.hash
      if (next !== path) {
        const position: Position = { y: scrollY, focus: link.getAttribute('href') ?? undefined }
        history.replaceState(position, '')
        history.pushState(null, '', next)
      }
      setVisit({path: next, smooth: isHome(path) && isHome(next)})
    }
    function restore() {
      setVisit({path: location.hash || '#/', previous: history.state, smooth: false})
    }
    addEventListener('click', follow)
    addEventListener('popstate', restore)
    return () => {
      removeEventListener('click', follow)
      removeEventListener('popstate', restore)
    }
  }, [path])

  useLayoutEffect(() => {
    const title = article?.title ?? (about ? 'About' : home ? 'Issue 001' : 'Page not found')
    document.title = title + ' — SIGNAL / NOISE'
    const index = path === '#/index' ? document.getElementById('index') : null
    const focusedLink = previous?.focus && [...document.links].find(link =>
      link.getAttribute('href') === previous.focus && link.getBoundingClientRect().top + scrollY >= previous.y)
    const target = focusedLink || index || document.getElementById('main')
    if (index || previous || smooth !== undefined) target?.focus({preventScroll: true})
    const top = previous?.y ?? index?.offsetTop ?? 0
    window.scrollTo({top, behavior: smooth && !prefersReduced() ? 'smooth' : 'instant'})
  }, [visit, article, about, home])

  return (
    <>
      <a href="#main" className="skip-link" onClick={event => {
        event.preventDefault()
        document.getElementById('main')?.focus()
      }}>Skip to content</a>
      <Header home={home} />
      <main id="main" tabIndex={-1}>
        {home ? <><Cover slide={slide} setSlide={setSlide} /><IssueIndex list={list} setList={setList} /></>
          : article ? <Reader key={article.number} story={article} />
          : about ? <About /> : <NotFound />}
      </main>
      <Footer />
    </>
  )
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
