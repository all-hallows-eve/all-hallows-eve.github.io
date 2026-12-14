import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Lightbox from '../components/Lightbox.jsx'
import Shuffle from '../components/Shuffle.jsx'
import useImageRatios from '../useImageRatios.js'
import { imageUrl, leadFiles, projects } from '../projects.js'

export default function Project() {
  const { slug } = useParams()
  const [open, setOpen] = useState(null)
  const project = projects.find((p) => p.slug === slug)
  const ratios = useImageRatios(
    project
      ? [
          ...leadFiles(project),
          ...project.images.filter((e) => e.slides).map((e) => norm(e.slides[0]).src),
        ].map((src) => imageUrl(project, src))
      : [],
  )

  if (!project) return <p>Project not found. <Link to="/">Back</Link></p>

  const entries = project.images
    .map((e) => (e.slides ? { slides: e.slides.map(norm).filter((x) => !x.hidden) } : norm(e)))
    .filter((e) => (e.slides ? e.slides.length > 0 : !e.hidden))
    .map((e) => (e.slides?.length === 1 ? e.slides[0] : e))
  const imageEntry = (src) => entries.find((e) => !e.slides && e.src === src)

  const mainFiles = leadFiles(project)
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

  const wide = (ratios[leadItems[0].url] ?? 3 / 4) >= 1

  return (
    <article className="project">
      <p className="back"><Link to="/works">← All works</Link></p>

      <div className={'project-hero' + (wide ? ' wide' : '')}>
        <div className="project-lead">
          {leadItems.map((it) => (
            <img key={it.key} src={it.url} alt={it.caption ?? ''} onClick={it.onClick} />
          ))}
        </div>
        <div className="project-details">
          <h2>{project.title}</h2>
          {project.completed && <p className="completed">{project.completed}</p>}
          {project.tools && <p className="tools">{project.tools}</p>}
          {project.description && <p className="description">{project.description}</p>}
        </div>
      </div>

      {restItems.length > 0 && (
        <div className="project-images">
          {restItems.map((it) =>
            it.slides ? (
              <div
                key={it.key}
                className="tile slides"
                style={{ aspectRatio: ratios[it.slides[0].url] ?? 4 / 3 }}
              >
                <Shuffle slides={it.slides} />
              </div>
            ) : (
              <img
                key={it.key}
                className="tile"
                src={it.url}
                alt={it.caption ?? ''}
                loading="lazy"
                onClick={it.onClick}
              />
            ),
          )}
        </div>
      )}

      {open !== null && (
        <Lightbox images={all} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
      )}
    </article>
  )
}

function norm(x) {
  return typeof x === 'string' ? { src: x } : x
}
