import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

export default function Cursor() {
  const [enabled, setEnabled] = useState(false)
  const [hover, setHover] = useState(null)
  const [down, setDown] = useState(false)
  const x = useMotionValue(-100), y = useMotionValue(-100)
  const rx = useSpring(x, { stiffness: 260, damping: 26, mass: 0.6 })
  const ry = useSpring(y, { stiffness: 260, damping: 26, mass: 0.6 })

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)')
    const update = () => setEnabled(mq.matches)
    update(); mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!enabled) return
    document.documentElement.classList.add('has-cursor')
    const move = (e) => {
      x.set(e.clientX); y.set(e.clientY)
      const t = e.target.closest?.('[data-cursor]')
      setHover(t ? t.getAttribute('data-cursor') || 'link' : null)
    }
    const d = () => setDown(true), u = () => setDown(false)
    const leave = () => { x.set(-100); y.set(-100) }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', d); window.addEventListener('pointerup', u)
    document.addEventListener('pointerleave', leave)
    return () => {
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', d); window.removeEventListener('pointerup', u)
      document.removeEventListener('pointerleave', leave)
    }
  }, [enabled, x, y])

  if (!enabled) return null
  return (
    <>
      <motion.div className="cursor-dot" style={{ x, y }} aria-hidden="true" />
      <motion.div className={`cursor-ring ${hover ? 'is-' + hover : ''}`} style={{ x: rx, y: ry }} aria-hidden="true"
        animate={{ scale: down ? 0.8 : hover ? 1.9 : 1 }} transition={{ type: 'spring', stiffness: 300, damping: 22 }} />
    </>
  )
}
