import Gallery from '../components/Gallery.jsx'
import { coverOf, imageUrl, mediums, projects } from '../projects.js'

export default function Works() {
  return mediums.map((medium) => (
    <section key={medium}>
      <Gallery
        heading={medium}
        items={projects
          .filter((p) => p.medium === medium)
          .map((p) => ({
            key: p.slug,
            url: imageUrl(p, coverOf(p)),
            caption: p.title,
            to: `/project/${p.slug}`,
          }))}
      />
    </section>
  ))
}
