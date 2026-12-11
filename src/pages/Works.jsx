import Gallery from '../components/Gallery.jsx'
import { imageUrl, mediums, projects } from '../projects.js'

export default function Works() {
  return mediums.map((medium) => (
    <section key={medium}>
      <Gallery
        heading={medium}
        items={projects
          .filter((p) => p.medium === medium)
          .map((p) => ({
            key: p.slug,
            url: imageUrl(p, p.cover),
            caption: p.title,
            to: `/project/${p.slug}`,
          }))}
      />
    </section>
  ))
}
