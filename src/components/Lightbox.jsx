import { useEffect } from 'react'

export default function Lightbox({ images, index, onClose, onChange }) {
  const image = images[index]

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onChange((index + 1) % images.length)
      if (e.key === 'ArrowLeft') onChange((index - 1 + images.length) % images.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, images.length, onClose, onChange])

  return (
    <div className="lightbox" onClick={onClose}>
      <figure onClick={(e) => e.stopPropagation()}>
        <img src={image.url} alt={image.caption ?? ''} />
        {image.caption && <figcaption>{image.caption}</figcaption>}
      </figure>
      <button className="close" onClick={onClose} aria-label="Close">×</button>
    </div>
  )
}
