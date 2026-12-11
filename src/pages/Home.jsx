import { Link } from 'react-router-dom'
import Gallery from '../components/Gallery.jsx'
import { imageUrl, projects, statement } from '../projects.js'

export default function Home() {
  const featured = projects.filter((p) => p.featured)

  return (
    <Gallery
      items={featured.map((p) => ({
        key: p.slug,
        url: imageUrl(p, p.cover),
        caption: p.title,
        to: `/project/${p.slug}`,
      }))}
    >
      <p className="see-all"><Link to="/works">See all works →</Link></p>
      <section>
        <h2>Statement</h2>
        {statement.trim().split(/\n\s*\n/).map((para, i) => <p key={i}>{para}</p>)}
      </section>
    </Gallery>
  )
}
