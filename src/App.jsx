import { useLayoutEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Works from './pages/Works.jsx'
import Project from './pages/Project.jsx'

export default function App() {
  const { pathname } = useLocation()
  useLayoutEffect(() => window.scrollTo(0, 0), [pathname])

  return (
    <>
      <header>
        <Link to="/" className="brand">
          <h1 className="site-name">Evie Pugh</h1>
          <p className="site-title">Graphic & Interdisciplinary Designer</p>
        </Link>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/works">Works</Link>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/works" element={<Works />} />
          <Route path="/project/:slug" element={<Project />} />
          <Route path="*" element={<p>Page not found. <Link to="/">Home</Link></p>} />
        </Routes>
      </main>
    </>
  )
}
