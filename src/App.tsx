import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import DemoPage from './pages/DemoPage'
import HomePage from './pages/HomePage'
import NotFound from './pages/NotFound'

/** Scroll to the top on page change, or to #section when the link has one. */
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        el.scrollIntoView()
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/examples/:slug" element={<DemoPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}
