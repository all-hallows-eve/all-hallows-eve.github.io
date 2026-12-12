import JustifiedGallery from './JustifiedGallery.jsx'

export default function Gallery({ heading, items, children }) {
  return (
    <div className="gallery">
      {heading && <h2>{heading}</h2>}
      <JustifiedGallery items={items} rowHeight={coverRowHeight()} captions>
        {children}
      </JustifiedGallery>
    </div>
  )
}

function coverRowHeight() {
  return Math.min(window.innerHeight * 0.6, window.innerWidth * 0.28)
}
