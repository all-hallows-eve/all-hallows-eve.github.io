import { useState } from 'react'

export default function Shuffle({ slides }) {
  const [i, setI] = useState(0)
  const n = slides.length
  const slide = slides[i]
  const go = (step) => (e) => {
    e.stopPropagation()
    setI((i + step + n) % n)
  }

  return (
    <div className="shuffle">
      <img src={slide.url} alt={slide.caption ?? ''} onClick={slide.onClick} />
      {n > 1 && (
        <>
          <button className="shuffle-prev" onClick={go(-1)} aria-label="Previous image">‹</button>
          <button className="shuffle-next" onClick={go(1)} aria-label="Next image">›</button>
          <span className="shuffle-count">{i + 1} / {n}</span>
        </>
      )}
    </div>
  )
}
