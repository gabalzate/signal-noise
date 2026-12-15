import { useEffect, useRef, useState } from 'react'
import { stories, storyHref, type Story } from './issue'
import { articles, type Passage } from './stories'
import { Icon, Wave } from './Identity'
import './reader.css'

function Feed() {
  const [replies, setReplies] = useState(2)
  const people = 60 / (replies + 1)

  return (
    <figure className="feed">
      <figcaption className="mono flex justify-between"><span>Fig. 02 / Simulation</span><span>60 posts</span></figcaption>
      <div className="feed-grid" aria-hidden="true">
        {Array.from({ length: 60 }, (_, i) => <i key={i} className={i % (replies + 1) ? 'bot' : 'person'} />)}
      </div>
      <div aria-live="polite" aria-atomic="true" className="feed-stats flex items-center">
        <span><i className="person" />{people} human</span>
        <span><i className="bot" />{60 - people} automated</span>
      </div>
      <label className="flex justify-between items-center" htmlFor="replies">
        Automatic replies per comment <output htmlFor="replies">{replies}</output>
      </label>
      <input type="range" min="0" max="5" value={replies} step="1" id="replies"
        onChange={event => setReplies(event.currentTarget.valueAsNumber)} />
    </figure>
  )
}

function Illustration({story}: {story: Story}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const kitchen = story.number === '01'
  const src = './art/' + (kitchen ? 'kitchen' : story.art) + '.webp'
  const alt = kitchen ? 'A disassembled cassette deck, a saucer of screws and a cat’s paw on a kitchen table.' : story.alt
  return (
    <figure className="artwork">
      <button type="button" className="block relative w-full" onClick={() => dialog.current?.showModal()} aria-label="Enlarge illustration">
        <img src={src} width="1536" height="1024" alt={alt} />
        <span className="art-expand"><Icon name="expand" /></span>
      </button>
      <figcaption className="mono">Fig. 01 &nbsp; / &nbsp; {kitchen ? 'Martin’s kitchen, reconstructed' : story.title}</figcaption>
      <dialog ref={dialog} className="lightbox" aria-label="Enlarged illustration" onClick={event => {
        if (event.target === event.currentTarget) dialog.current?.close()
      }}>
        <button type="button" className="round" aria-label="Close illustration" onClick={() => dialog.current?.close()}><Icon name="close" /></button>
        <img src={src} loading="lazy" width="1536" height="1024" alt={alt} />
      </dialog>
    </figure>
  )
}

function ReaderTools({onSize, large}: {onSize: () => void, large: boolean}) {
  const [status, setStatus] = useState<'copied' | 'failed' | ''>('')
  useEffect(() => {
    if (status !== 'copied') return
    const timer = setTimeout(() => setStatus(''), 2500)
    return () => clearTimeout(timer)
  }, [status])
  async function copy() {
    try {
      await navigator.clipboard.writeText(location.href)
      setStatus('copied')
    } catch { setStatus('failed') }
  }
  return (
    <div className="tools flex items-center relative">
      <button type="button" title="Larger text" aria-label="Larger text" aria-pressed={large} className="type-button" onClick={onSize}>A<span>a</span></button>
      <button type="button" title="Copy link" aria-label="Copy article link" onClick={copy}><Icon name={status === 'copied' ? 'check' : 'link'} size={19} /></button>
      <span role="status" className="copy-result">{status === 'copied' ? 'Copied' : status === 'failed' &&
        <input aria-label="Article link" value={location.href} onFocus={e => e.target.select()} readOnly autoFocus />}</span>
    </div>
  )
}

function Paragraph({ passage }: { passage: Passage }) {
  if (typeof passage === 'string') return <p>{passage}</p>
  if ('quote' in passage) return <blockquote>“{passage.quote}”</blockquote>
  return <Feed />
}

function Progress() {
  const indicator = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const article = document.getElementById('story')!
    function update() {
      const end = article.offsetTop + article.offsetHeight - innerHeight
      const ratio = Math.max(0, Math.min(scrollY / Math.max(end, 1), 1))
      if (indicator.current) indicator.current.style.transform = 'scaleX(' + ratio + ')'
    }
    const observer = new ResizeObserver(update)
    observer.observe(article)
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', update)
    update()
    return () => {
      observer.disconnect()
      removeEventListener('scroll', update)
      removeEventListener('resize', update)
    }
  }, [])
  return <div className="progress-track" aria-hidden="true"><div ref={indicator} /></div>
}

export function Reader({story}: {story: Story}) {
  const [large, setLarge] = useState(false)
  const chapters = articles[story.number]!
  const next = stories[Number(story.number) % stories.length]!
  const cover = story.number === '01'

  return (
    <div className="reader frame">
      <Progress />
      <article id="story">
        <header className="article-header">
          <div className="eyebrow justify-center"><span className="square" />{story.section} &nbsp; / &nbsp; {story.number}</div>
          <h1>{cover ? <>The Internet Is Becoming <br />a Place <em>Without People</em></> : story.title}</h1>
          <p>{story.deck}</p>
          <div className="byline flex justify-between items-center">
            <div className="flex items-center byline-name"><span>By <strong>{story.author}</strong></span>
              <span className="mono">{story.minutes} min read</span>
            </div>
            <ReaderTools large={large} onSize={() => setLarge(v => !v)} />
          </div>
        </header>
        <div className={'prose' + (large ? ' large' : '')}>
          {chapters.map(({ heading, content }, i) => (
            <section key={i}>
              {heading && <h2>{heading}</h2>}
              {content.map((passage, j) => <Paragraph key={j} passage={passage} />)}
              {story.art && i === 0 && <Illustration story={story} />}
            </section>
          ))}
          <Wave />
        </div>
      </article>
      <a className="up-next flex flex-col" href={storyHref(next)}>
        <span className="mono flex items-center gap-3"><span className="square" />Next story &nbsp;/&nbsp; {next.number}</span>
        <span className="flex items-center justify-between gap-6">{next.title}<Icon name="arrow" size={54} /></span>
      </a>
    </div>
  )
}
