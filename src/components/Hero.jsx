import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useScroll } from 'motion/react'
import { ArrowUpRight, Download } from 'lucide-react'
import { PopeyeShadow, TheyyamHalo, Runway, Skyline, Aircraft, GlyphCrown, GlyphTower } from './Art'
import { RESUME_URL } from '../data.jsx'
import Socials from './Socials'
import Magnetic from './Magnetic'

const ease = [0.22, 1, 0.36, 1]

function Word({ text, delay, className, reduced }) {
  return (
    <span className={`word ${className}`} aria-hidden="true">
      {text.split('').map((ch, i) => (
        <span className="char-mask" key={i}>
          <motion.span className="char"
            initial={reduced ? { opacity: 0 } : { y: '105%', rotate: 6 }}
            animate={reduced ? { opacity: 1 } : { y: '0%', rotate: 0 }}
            transition={{ delay: delay + i * 0.045, duration: 1.05, ease }}>
            {ch}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

export default function Hero({ start, reduced, onResume }) {
  const ref = useRef(null)
  const mx = useMotionValue(0), my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 50, damping: 18 })
  const sy = useSpring(my, { stiffness: 50, damping: 18 })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  // pointer parallax layers (desktop) + scroll parallax (all)
  const haloX = useTransform(sx, (v) => v * -12)
  const portraitX = useTransform(sx, (v) => v * 10)
  const nameX = useTransform(sx, (v) => v * 18)
  const lightX = useTransform(sx, (v) => `${50 + v * 12}%`)
  const lightY = useTransform(sy, (v) => `${38 + v * 8}%`)
  const scrollPortrait = useTransform(scrollYProgress, [0, 1], ['0%', reduced ? '0%' : '12%'])
  const scrollName = useTransform(scrollYProgress, [0, 1], ['0%', reduced ? '0%' : '-30%'])
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, reduced ? 1 : 0.25])

  useEffect(() => {
    if (reduced) return
    const mq = window.matchMedia('(pointer: fine)')
    if (!mq.matches) return
    const move = (e) => {
      mx.set(e.clientX / window.innerWidth - 0.5)
      my.set(e.clientY / window.innerHeight - 0.5)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [reduced, mx, my])

  const d = (s) => (reduced ? 0 : s)

  return (
    <section ref={ref} className="hero" aria-labelledby="hero-name">
      <motion.div className="hero-light" style={{ '--lx': lightX, '--ly': lightY }} aria-hidden="true" />
      <div className="hero-grain" aria-hidden="true" />

      {/* Dubai skyline at the far edge of the frame */}
      <motion.div className="hero-skyline" aria-hidden="true"
        initial={{ opacity: 0, y: 40 }} animate={start ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: d(1.4), duration: 1.6, ease }}>
        <Skyline className="skyline-svg" />
      </motion.div>

      {/* Thalassery headgear halo */}
      <motion.div className="hero-halo-wrap" style={{ x: haloX }} aria-hidden="true">
        <motion.div className="hero-halo" initial={{ opacity: 0, scale: 0.85, rotate: -20 }}
          animate={start ? { opacity: 1, scale: 1, rotate: 0 } : {}} transition={{ delay: d(0.5), duration: 2.4, ease }}>
          <TheyyamHalo className="halo-svg" />
        </motion.div>
      </motion.div>

      {/* Name, back layer */}
      <motion.h1 id="hero-name" className="hero-name" style={{ x: nameX, y: scrollName }}>
        <span className="sr-only">Prajay Prakash</span>
        {start && <Word text="PRAJAY" delay={d(0.15)} className="name-a" reduced={reduced} />}
        {start && <Word text="PRAKASH" delay={d(0.35)} className="name-b" reduced={reduced} />}
      </motion.h1>

      {/* Portrait */}
      <motion.div className="hero-portrait" style={{ x: portraitX, y: scrollPortrait, opacity: fade }}>
        <motion.div className="portrait-mask"
          initial={reduced ? { opacity: 0 } : { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.12 }}
          animate={start ? (reduced ? { opacity: 1 } : { clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }) : {}}
          transition={{ delay: d(0.55), duration: 1.6, ease: [0.76, 0, 0.24, 1] }}>
          <picture>
            <source srcSet="/portrait-720.webp 720w, /portrait.webp 1087w" sizes="(max-width: 760px) 100vw, 46vw" type="image/webp" />
            <img src="/portrait.jpg" alt="Portrait of Prajay Prakash" width="1087" height="1447" fetchpriority="high" decoding="async" />
          </picture>
          {/* Sailor shadow sits between the photo and its cut-out, so it reads as cast behind him */}
          <div className="portrait-shadow" aria-hidden="true"><PopeyeShadow className="shadow-svg" /></div>
          <picture className="portrait-cut" aria-hidden="true">
            <source srcSet="/portrait-cut-720.webp 720w, /portrait-cut.webp 1087w" sizes="(max-width: 760px) 100vw, 46vw" type="image/webp" />
            <img src="/portrait-cut.webp" alt="" width="1087" height="1447" decoding="async" />
          </picture>
          <span className="rim rim-l" aria-hidden="true" />
          <span className="rim rim-r" aria-hidden="true" />
        </motion.div>
      </motion.div>

      {/* Outline echo of surname, front layer */}
      <motion.div className="hero-name-echo" style={{ x: nameX, y: scrollName }} aria-hidden="true">
        {start && <Word text="PRAJAY" delay={d(0.15)} className="name-a" reduced={reduced} />}
        {start && <Word text="PRAKASH" delay={d(0.35)} className="name-b" reduced={reduced} />}
      </motion.div>

      {/* Copy + actions */}
      <div className="hero-copy">
        <motion.p className="hero-title" initial={{ opacity: 0, y: 20 }} animate={start ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: d(1.1), duration: 0.9, ease }}>
          <span className="rule" />
          <span className="ht-main">Operation Executive</span>
          <span className="ht-sep">|</span>
          <span className="ht-sub">Logistics &amp; Supply Chain</span>
        </motion.p>
        {/* Thalassery → Bengaluru → Dubai */}
        <motion.div className="hero-route" aria-hidden="true" initial={{ opacity: 0 }} animate={start ? { opacity: 1 } : {}}
          transition={{ delay: d(1.3), duration: 1 }}>
          <span className="place-icon pi-1"><GlyphCrown /></span>
          <span className="route-line"><Aircraft className="route-plane" /></span>
          <span className="place-icon pi-2"><Aircraft /></span>
          <span className="route-line"><Aircraft className="route-plane p2" /></span>
          <span className="place-icon pi-3"><GlyphTower /></span>
        </motion.div>
        <div className="hero-actions">
          <motion.div className="ha-item ha-1"
            initial={reduced ? { opacity: 0 } : { opacity: 0, x: -90, scale: 0.78, filter: 'blur(12px)' }}
            animate={start ? { opacity: 1, x: 0, scale: 1, filter: 'blur(0px)' } : {}}
            transition={{ delay: d(1.45), duration: 1.15, ease: [0.16, 1, 0.3, 1] }}>
            <Magnetic>
              <motion.button className="cta cta-primary" onClick={onResume} data-cursor="cta"
                whileHover={reduced ? undefined : { scale: 1.04 }} whileTap={{ scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 420, damping: 22 }}>
                <span className="cta-border" aria-hidden="true" />
                <span className="cta-fill" aria-hidden="true" />
                <span className="cta-sheen" aria-hidden="true" />
                <span className="cta-text">View my resume</span>
                <span className="cta-icon-wrap" aria-hidden="true">
                  <ArrowUpRight size={20} strokeWidth={1.7} className="cta-icon" />
                </span>
              </motion.button>
            </Magnetic>
          </motion.div>
          <motion.div className="ha-item ha-2"
            initial={reduced ? { opacity: 0 } : { opacity: 0, x: 90, scale: 0.78, filter: 'blur(12px)' }}
            animate={start ? { opacity: 1, x: 0, scale: 1, filter: 'blur(0px)' } : {}}
            transition={{ delay: d(1.62), duration: 1.15, ease: [0.16, 1, 0.3, 1] }}>
            <Magnetic>
              <motion.a className="cta cta-secondary" href={RESUME_URL} download="Prajay_Prakash_Resume.pdf" data-cursor="cta"
                whileHover={reduced ? undefined : { scale: 1.04 }} whileTap={{ scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 420, damping: 22 }}>
                <span className="cta-border" aria-hidden="true" />
                <span className="cta-fill" aria-hidden="true" />
                <span className="cta-sheen" aria-hidden="true" />
                <span className="cta-text">Download resume</span>
                <span className="cta-icon-wrap" aria-hidden="true">
                  <Download size={20} strokeWidth={1.7} className="cta-icon" />
                </span>
              </motion.a>
            </Magnetic>
          </motion.div>
        </div>
      </div>

      {start && (
        <div className="hero-socials">
          <Socials variant="hero" delay={d(1.6)} reduced={reduced} />
        </div>
      )}

      <motion.div className="hero-runway" initial={{ opacity: 0 }} animate={start ? { opacity: 1 } : {}}
        transition={{ delay: d(1.8), duration: 1.2 }} aria-hidden="true">
        <Runway className="runway-svg" />
      </motion.div>

      <motion.a href="#about" className="scroll-cue" aria-label="Scroll to about" data-cursor="link"
        initial={{ opacity: 0 }} animate={start ? { opacity: 1 } : {}} transition={{ delay: d(2.1) }}>
        <span>Scroll</span><i />
      </motion.a>
    </section>
  )
}
