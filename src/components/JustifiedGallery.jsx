import { useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Shuffle from './Shuffle.jsx'
import useImageRatios from '../useImageRatios.js'

const GAP = 24

export default function JustifiedGallery({ items, firstRowHeight, maxRowHeight = Infinity, rowHeight, captions = false, children }) {
  const ref = useRef(null)
  const width = useWidth(ref)
  const ratios = useImageRatios(items.flatMap((it) => (it.slides ? it.slides.map((s) => s.url) : [it.url])))
  const urlOf = (it) => (it.slides ? it.slides[0].url : it.url)

  const target = Math.min((rowHeight ?? defaultRowHeight)(), maxRowHeight)
  const first = Math.min(firstRowHeight ?? target, maxRowHeight)
  const ratioOf = (it) => ratios[urlOf(it)] ?? 4 / 3
  const rows = !width ? []
    : width < 600 ? items.map((it) => ({ items: [it], height: width / ratioOf(it) }))
    : layoutRows(items, ratioOf, width, (i) => (i === 0 ? first : target), maxRowHeight)

  const rowWidth = (row) => row.items.reduce((w, it) => w + ratioOf(it) * row.height, 0) + (row.items.length - 1) * GAP
  const widest = rows.length ? Math.max(...rows.map(rowWidth)) : undefined

  return (
    <div className="justified" ref={ref}>
      {rows.map((row) => (
        <div key={row.items[0].key} className="justified-row">
          {row.items.map((it) => {
            const media = it.slides
              ? <Shuffle slides={it.slides} />
              : <img src={it.url} alt={it.caption ?? ''} loading="lazy" />
            const inner = (
              <>
                <div className="tile-media" style={{ height: row.height }}>{media}</div>
                {captions && it.caption && <div className="tile-caption">{it.caption}</div>}
              </>
            )
            const style = { width: ratioOf(it) * row.height }
            return it.to
              ? <Link key={it.key} to={it.to} className="tile" style={style}>{inner}</Link>
              : <div key={it.key} className="tile" style={style} onClick={it.onClick}>{inner}</div>
          })}
        </div>
      ))}
      {children && <div className="justified-after" style={{ maxWidth: widest }}>{children}</div>}
    </div>
  )
}

function defaultRowHeight() {
  return Math.min(window.innerWidth * 0.27, window.innerHeight * 0.6)
}

function layoutRows(items, ratioOf, width, targetFor, maxRowHeight) {
  const n = items.length
  const cost = new Array(n + 1).fill(Infinity)
  const from = new Array(n + 1).fill(0)
  const height = new Array(n + 1).fill(0)
  cost[0] = 0
  for (let j = 1; j <= n; j++) {
    let ratioSum = 0
    for (let i = j - 1; i >= 0; i--) {
      ratioSum += ratioOf(items[i])
      const t = targetFor(i === 0 ? 0 : 1)
      const fill = (width - (j - i - 1) * GAP) / ratioSum
      if (fill < t * 0.5 && j - i > 1) break
      let h
      if (j === n && fill > t) {
        const maxStretch = Math.min(i === 0 ? t : t * 1.25, maxRowHeight)
        h = fill <= maxStretch ? fill : t
      } else {
        if (fill > maxRowHeight && j - i > 1) continue
        h = Math.min(fill, maxRowHeight)
      }
      const c = cost[i] + ((h - t) / t) ** 2
      if (c < cost[j]) {
        cost[j] = c
        from[j] = i
        height[j] = h
      }
    }
  }
  const rows = []
  for (let j = n; j > 0; j = from[j]) rows.unshift({ items: items.slice(from[j], j), height: height[j] })
  return rows
}

function useWidth(ref) {
  const [width, setWidth] = useState(0)
  useLayoutEffect(() => {
    const el = ref.current
    const ro = new ResizeObserver(([entry]) => setWidth(Math.floor(entry.contentRect.width)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [ref])
  return width
}
