import { useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { coverOf, featured, imageUrl, projects, statement } from '../projects.js'

const CAPTION = 32
const ADVANCE_MS = 4000
const BOTTOM = 32

export default function Home() {
  const shown = featured.map((slug) => projects.find((p) => p.slug === slug)).filter(Boolean)
  const stripRef = useRef(null)
  const afterRef = useRef(null)
  const height = useStripHeight(stripRef, afterRef)
  const [canLeft, canRight, scrollBy] = useScrollEnds(stripRef, height)
  const pause = useAutoAdvance(stripRef)

  return (
    <div className="home">
      <div
        className="strip-wrap"
        style={{ '--h': `${height}px` }}
        onMouseEnter={() => pause.set('hover', true)}
        onMouseLeave={() => pause.set('hover', false)}
        onFocus={() => pause.set('focus', true)}
        onBlur={() => pause.set('focus', false)}
        onTouchStart={() => pause.hold()}
        onWheel={() => pause.hold()}
      >
        <div className="strip" ref={stripRef}>
          {shown.map((p) => (
            <Link key={p.slug} to={`/project/${p.slug}`} className="tile">
              <img src={imageUrl(p, coverOf(p))} alt={p.title} />
              <div className="tile-caption">{p.title}</div>
            </Link>
          ))}
        </div>
      </div>

      <div ref={afterRef}>
        <div className="strip-bar">
          {(canLeft || canRight) && (
            <span className="strip-nav">
              <button onClick={() => { pause.hold(); scrollBy(-1) }} disabled={!canLeft} aria-label="Scroll left">‹</button>
              <button onClick={() => { pause.hold(); scrollBy(1) }} disabled={!canRight} aria-label="Scroll right">›</button>
            </span>
          )}
          <p className="see-all"><Link to="/works">See all works →</Link></p>
        </div>
        <section className="statement">
          {statement.trim().split(/\n\s*\n/).map((para, i) => <p key={i}>{para}</p>)}
        </section>
      </div>
    </div>
  )
}

function useStripHeight(stripRef, afterRef) {
  const [height, setHeight] = useState(400)
  useLayoutEffect(() => {
    const update = () => {
      if (!stripRef.current || !afterRef.current) return
      const top = stripRef.current.getBoundingClientRect().top + window.scrollY
      const below = afterRef.current.offsetHeight
      const room = window.innerHeight - top - CAPTION - below - BOTTOM
      setHeight(Math.round(Math.max(240, Math.min(room, window.innerHeight * 0.7))))
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(afterRef.current)
    window.addEventListener('resize', update)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', update)
    }
  }, [stripRef, afterRef])
  return height
}

function useScrollEnds(ref, height) {
  const [ends, setEnds] = useState([false, false])
  useLayoutEffect(() => {
    const el = ref.current
    const update = () =>
      setEnds([el.scrollLeft > 4, el.scrollLeft + el.clientWidth < el.scrollWidth - 4])
    update()
    el.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    const imgs = [...el.querySelectorAll('img')]
    imgs.forEach((img) => img.addEventListener('load', update))
    return () => {
      el.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      imgs.forEach((img) => img.removeEventListener('load', update))
    }
  }, [ref, height])
  const scrollBy = (dir) => {
    const el = ref.current
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' })
  }
  return [...ends, scrollBy]
}

function useAutoAdvance(ref) {
  const state = useRef({ hover: false, focus: false, until: 0 })
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => {
      const s = state.current
      const el = ref.current
      if (!el || s.hover || s.focus || Date.now() < s.until || document.hidden) return
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) {
        el.scrollTo({ left: 0, behavior: 'smooth' })
        return
      }
      const start = el.firstElementChild?.offsetLeft ?? 0
      const next = [...el.children].find((c) => c.offsetLeft - start > el.scrollLeft + 4)
      if (next) el.scrollTo({ left: next.offsetLeft - start, behavior: 'smooth' })
    }, ADVANCE_MS)
    return () => clearInterval(id)
  }, [ref])
  return {
    set: (key, value) => { state.current[key] = value },
    hold: () => { state.current.until = Date.now() + ADVANCE_MS * 2 },
  }
}
