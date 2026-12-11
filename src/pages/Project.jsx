import { useLayoutEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import JustifiedGallery from '../components/JustifiedGallery.jsx'
import Lightbox from '../components/Lightbox.jsx'
import useImageRatios from '../useImageRatios.js'
import { imageUrl, projects } from '../projects.js'

export default function Project() {
  const { slug } = useParams()
  const [open, setOpen] = useState(null)
  const project = projects.find((p) => p.slug === slug)
  const heroRef = useRef(null)
  const fitHeight = useFitHeight(heroRef, slug)
  const heroWidth = useWidth(heroRef)
  const leadRatios = useImageRatios(
    project ? (project.main ?? [project.cover]).map((src) => imageUrl(project, src)) : [],
  )

  if (!project) return <p>Project not found. <Link to="/">Back</Link></p>

  const norm = (x) => (typeof x === 'string' ? { src: x } : x)
  const entries = project.images.map((e) => (e.slides ? { slides: e.slides.map(norm) } : norm(e)))
  const imageEntry = (src) => entries.find((e) => !e.slides && e.src === src) ?? { src }

  const mainFiles = project.main ?? [project.cover]
  const lead = mainFiles.map(imageEntry)
  const rest = entries.filter((e) => e.slides || !mainFiles.includes(e.src))

  const all = []
  const add = (img) => all.push({ ...img, url: imageUrl(project, img.src) }) - 1
  const toItem = (e) => {
    if (e.slides) {
      const slides = e.slides.map((img) => {
        const i = add(img)
        return { url: all[i].url, caption: img.caption, onClick: () => setOpen(i) }
      })
      return { key: 'slides:' + e.slides.map((img) => img.src).join('+'), slides }
    }
    const i = add(e)
    return { key: e.src, url: all[i].url, caption: e.caption, onClick: () => setOpen(i) }
  }
  const leadItems = lead.map(toItem)
  const restItems = rest.map(toItem)

  const leadRatio = leadRatios[leadItems[0].url] ?? 3 / 4
  const wide = leadRatio >= 1

  return (
    <article className="project">
      <p className="back"><Link to="/works">← All works</Link></p>

      <div className={'project-hero' + (wide ? ' wide' : '')} ref={heroRef}>
        <LeadImages
          items={leadItems}
          ratios={leadRatios}
          height={wide ? fitHeight - 130 : restItems.length ? Math.max(360, fitHeight - PEEK) : fitHeight}
          maxWidth={heroWidth}
          besideText={!wide}
        />
        <div className="project-details">
          <h2>{project.title}</h2>
          {project.completed && <p className="completed">{project.completed}</p>}
          {project.tools && <p className="tools">{project.tools}</p>}
          {project.description && <p className="description">{project.description}</p>}
        </div>
      </div>

      {restItems.length > 0 && <JustifiedGallery maxRowHeight={fitHeight} items={restItems} />}

      {open !== null && (
        <Lightbox images={all} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
      )}
    </article>
  )
}

const DETAILS_MIN = 320
const GAP = 24
const PEEK = 180
function LeadImages({ items, ratios, height, maxWidth, besideText }) {
  const ratioOf = (it) => ratios[it.url] ?? 3 / 4
  const ratioSum = items.reduce((sum, it) => sum + ratioOf(it), 0)
  const room = maxWidth - GAP * (items.length - 1) - (besideText ? DETAILS_MIN + GAP : 0)
  const h = maxWidth < 700 ? null : Math.min(height, room / ratioSum)
  return (
    <div className="project-lead">
      {items.map((it) => (
        <img
          key={it.key}
          src={it.url}
          alt={it.caption ?? ''}
          onClick={it.onClick}
          style={h ? { height: h, width: ratioOf(it) * h } : undefined}
        />
      ))}
    </div>
  )
}

function useWidth(ref) {
  const [width, setWidth] = useState(0)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => setWidth(Math.floor(entry.contentRect.width)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [ref])
  return width
}

function useFitHeight(ref, slug) {
  const [height, setHeight] = useState(600)
  useLayoutEffect(() => {
    const update = () => {
      if (!ref.current) return
      const top = ref.current.getBoundingClientRect().top + window.scrollY
      setHeight(Math.max(400, window.innerHeight - top - 24))
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [ref, slug])
  return height
}
