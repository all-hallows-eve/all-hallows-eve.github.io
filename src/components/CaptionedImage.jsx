export default function CaptionedImage({ src, caption }) {
  return (
    <figure className="captioned">
      <img src={src} alt={caption ?? ''} loading="lazy" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}
