import { useEffect, useState, useCallback } from 'react'
import { AnimatePresence, useReducedMotion, MotionConfig } from 'motion/react'
import Loader from './components/Loader'
import Hero from './components/Hero'
import Story from './components/Story'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Cursor from './components/Cursor'
import ResumeModal from './components/ResumeModal'

export default function App() {
  const reduced = useReducedMotion()
  const [loading, setLoading] = useState(true)
  const [resume, setResume] = useState(false)

  useEffect(() => {
    // Short intro: wait for the portrait (or a cap), never longer than ~1.7s.
    const minTime = reduced ? 250 : 1500
    const t0 = performance.now()
    let done = false
    const finish = () => {
      if (done) return; done = true
      const wait = Math.max(0, minTime - (performance.now() - t0))
      setTimeout(() => setLoading(false), wait)
    }
    const img = new Image()
    img.onload = finish; img.onerror = finish
    img.src = '/portrait.webp'
    const cap = setTimeout(finish, 1700)
    return () => clearTimeout(cap)
  }, [reduced])

  useEffect(() => {
    if (window.location.hash === '#resume') setResume(true)
  }, [])

  const open = useCallback(() => setResume(true), [])
  const close = useCallback(() => setResume(false), [])

  return (
    <MotionConfig reducedMotion="user">
      <Cursor />
      <AnimatePresence>{loading && <Loader key="loader" reduced={reduced} />}</AnimatePresence>
      <main>
        <Hero start={!loading} reduced={reduced} onResume={open} />
        <Story />
        <Contact onResume={open} />
      </main>
      <Footer />
      <AnimatePresence>{resume && <ResumeModal key="resume" onClose={close} />}</AnimatePresence>
    </MotionConfig>
  )
}
