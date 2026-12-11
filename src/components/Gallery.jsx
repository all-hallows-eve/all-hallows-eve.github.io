import { Link } from 'react-router-dom'
import CaptionedImage from './CaptionedImage.jsx'
import useImageRatios from '../useImageRatios.js'

export default function Gallery({ heading, items, children }) {
  const ratios = useImageRatios(items.map((it) => it.url))
  const portrait = Object.fromEntries(Object.entries(ratios).map(([url, r]) => [url, r < 1]))
  const units = groupIntoUnits(items, (it) => portrait[it.url])

  return (
    <div className="grid" style={{ '--cols': Math.max(1, units.length) }}>
      {heading && <h2>{heading}</h2>}
      {units.map((unit) => (
        <div key={unit[0].key} className="unit">
          {unit.map((it) => {
            const className = portrait[it.url] ? 'tile portrait' : 'tile'
            const image = <CaptionedImage src={it.url} caption={it.caption} />
            return it.to ? (
              <Link key={it.key} to={it.to} className={className}>{image}</Link>
            ) : (
              <div key={it.key} className={className} onClick={it.onClick}>{image}</div>
            )
          })}
        </div>
      ))}
      {children && <div className="grid-after">{children}</div>}
    </div>
  )
}

function groupIntoUnits(items, isPortrait) {
  const units = []
  let waiting = null
  for (const it of items) {
    if (isPortrait(it)) {
      units.push([it])
    } else if (waiting) {
      waiting.push(it)
      waiting = null
    } else {
      waiting = [it]
      units.push(waiting)
    }
  }
  return units
}
