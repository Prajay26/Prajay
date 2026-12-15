import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react'
import { ABOUT, QUOTE } from '../data.jsx'
import { Aircraft, GlyphCrown, GlyphTower } from './Art'

const ease = [0.22, 1, 0.36, 1]
const PATH = 'M 30 330 C 260 60, 520 60, 700 180 S 1100 330, 1360 90'

export default function Story() {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 40%'] })
  const draw = useTransform(scrollYProgress, [0, 0.8], [reduced ? 1 : 0, 1])
  const plane = useTransform(scrollYProgress, [0, 0.85], ['0%', '100%'])
  const words = ABOUT.split(' ')

  return (
    <section id="about" ref={ref} className="story" aria-labelledby="about-heading">
      {/* Woven route: Thalassery → Bengaluru → Dubai, as an ambient flight path */}
      <div className="story-route" aria-hidden="true">
        <svg viewBox="0 0 1400 340" preserveAspectRatio="none">
          <path d={PATH} className="route-ghost" />
          <motion.path d={PATH} className="route-drawn" style={{ pathLength: draw }} />
        </svg>
        {!reduced && (
          <motion.div className="route-runner" style={{ offsetDistance: plane, offsetPath: `path('${PATH}')` }}>
            <Aircraft />
          </motion.div>
        )}
        <span className="route-mark m1"><GlyphCrown /><em>11.75° N</em></span>
        <span className="route-mark m2"><Aircraft /><em>13.20° N</em></span>
        <span className="route-mark m3"><GlyphTower /><em>25.20° N</em></span>
      </div>

      <div className="story-grid">
        <div className="about">
          <motion.p className="eyebrow" initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.6 }} transition={{ duration: 0.7, ease }}>
            <span className="rule" />About
          </motion.p>
          <h2 id="about-heading" className="sr-only">About</h2>
          <p className="about-text">
            {words.map((w, i) => (
              <motion.span key={i} className="about-word"
                initial={reduced ? false : { opacity: 0.08, y: 10, filter: 'blur(6px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ delay: i * 0.035, duration: 0.7, ease }}>
                {w}{' '}
              </motion.span>
            ))}
          </p>
        </div>

        <motion.div className="quote-wrap" initial={reduced ? false : 'hidden'} whileInView="show"
          viewport={{ once: true, amount: 0.3 }}>
          <motion.figure className="quote"
            variants={{ hidden: { clipPath: 'inset(0% 0% 0% 100%)' }, show: { clipPath: 'inset(0% 0% 0% 0%)' } }}
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}>
            <span className="quote-mark" aria-hidden="true">“</span>
            <div className="quote-texture" aria-hidden="true" />
            <blockquote>
              <motion.p variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }}
                transition={{ delay: 0.5, duration: 1, ease }}>
                {QUOTE}
              </motion.p>
            </blockquote>
          </motion.figure>
        </motion.div>
      </div>
    </section>
  )
}
