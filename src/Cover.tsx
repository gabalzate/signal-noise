import { useRef, type Dispatch, type SetStateAction } from 'react'
import { Icon, Wordmark } from './Identity'
import { stories, storyHref, type Story } from './issue'

const features = stories.slice(0, 3)

export function Cover({slide, setSlide}: {slide: number, setSlide: Dispatch<SetStateAction<number>>}) {
  const story = features[slide]!
  const touch = useRef<{ x: number, y: number } | null>(null)

  function shift(by: number) {
    setSlide(current => (current + by + features.length) % features.length)
  }

  return (
    <>
      <h1 className="masthead frame">
        <span className="sr-only">SIGNAL / NOISE</span>
        <Wordmark />
      </h1>
      <section className="cover frame relative" aria-label="Featured stories" aria-roledescription="carousel"
        onKeyDown={event => {
          if (event.key === 'ArrowRight') shift(1)
          if (event.key === 'ArrowLeft') shift(-1)
        }}>
        <div className="cover-stage" key={story.slug}
          onTouchStart={event => {
            const finger = event.touches[0]!
            touch.current = event.touches.length === 1 ? { x: finger.clientX, y: finger.clientY } : null
          }}
          onTouchEnd={event => {
            if (!touch.current) return
            const finger = event.changedTouches[0]!
            const dx = finger.clientX - touch.current.x
            const dy = finger.clientY - touch.current.y
            if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) shift(dx > 0 ? -1 : 1)
            touch.current = null
          }}>
          <div className={'cover-art ' + story.art}>
            <img src={'./art/' + story.art + '.webp'} alt={story.alt} fetchPriority="high" width="1536" height="1024" />
          </div>
          <div className="cover-copy">
            <div className="eyebrow flex items-center"><span className="square" />{story.number === '03' ? 'AI essay' : story.section}</div>
            <h2 className="headline">
              <a href={storyHref(story)} className="cover-link">
                {story.lines!.map((line, index, lines) => index === lines.length - 1
                  ? <em key={line}>{line}</em> : <span key={line}>{line} </span>)}
              </a>
            </h2>
            <p className="deck">{story.deck}</p>
            <div className="cover-action flex items-center">
              <a className="cta inline-flex items-center" href={storyHref(story)}>Read story
                <Icon name="arrow" className="-rotate-45" size={21} />
              </a>
              <span className="mono">{story.minutes} min read</span>
            </div>
          </div>
        </div>
        <div className="slide-controls flex items-center">
          <div className="flex items-center slide-number mono" aria-live="polite" aria-atomic="true">
            <span className="sr-only">Story </span>{story.number}
            <span className="slash">/</span><span className="muted">03</span>
            <span className="sr-only">{' · ' + story.title}</span>
          </div>
          <button type="button" className="round" aria-label="Previous featured story" onClick={() => shift(-1)}>
            <Icon name="arrow" className="rotate-180" />
          </button>
          <button type="button" className="round" aria-label="Next featured story" onClick={() => shift(1)}>
            <Icon name="arrow" />
          </button>
        </div>
      </section>
    </>
  )
}

function StoryLink({ story }: { story: Story }) {
  return (
    <a href={storyHref(story)} className={'story-link story-' + story.number}>
      {story.art && <div className="story-thumb">
        <img src={'./art/' + story.art + '.webp'} alt="" width="1536" height="1024" loading="lazy" />
      </div>}
      <div className="story-meta mono flex items-center">
        <span>{story.number}</span>
        <span>{story.section}</span>
      </div>
      <h3>{story.title}</h3>
      <p>{story.deck}</p>
      <div className="story-credit flex items-center">
        <span>{story.author}</span><span className="mono">{story.minutes} min read</span>
      </div>
      <Icon className="jump -rotate-45" name="arrow" size={26} />
    </a>
  )
}

export function IssueIndex({list, setList}: {list: boolean, setList: (value: boolean) => void}) {
  return (
    <section id="index" tabIndex={-1} className="frame issue-index" aria-labelledby="index-heading">
      <div className="index-header flex items-center justify-between">
        <h2 id="index-heading" className="flex items-start">Issue Index <sup className="mono">(06)</sup></h2>
        <div className="layout-switch flex" role="group" aria-label="Index layout">
          <button type="button" aria-pressed={!list} aria-label="Editorial grid" onClick={() => setList(false)}>
            <Icon name="grid" size={18} /><span>Grid</span>
          </button>
          <button type="button" aria-pressed={list} aria-label="Compact list" onClick={() => setList(true)}>
            <Icon name="list" size={18} /><span>List</span>
          </button>
        </div>
      </div>
      <div className={list ? 'contents-list' : 'contents-grid'}>
        {stories.map(story => <StoryLink key={story.slug} story={story} />)}
      </div>
    </section>
  )
}
