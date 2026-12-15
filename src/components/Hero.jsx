import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useScroll } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { PipeShadow, TheyyamHalo, Runway, Skyline, Aircraft } from './Art'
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
  const shadowX = useTransform(sx, (v) => v * -26)
  const shadowY = useTransform(sy, (v) => v * -14)
  const haloX = useTransform(sx, (v) => v * -12)
  const portraitX = useTransform(sx, (v) => v * 10)
  const nameX = useTransform(sx, (v) => v * 18)
  const lightX = useTransform(sx, (v) => `${50 + v * 12}%`)
  const lightY = useTransform(sy, (v) => `${38 + v * 8}%`)
  const scrollPortrait = useTransform(scrollYProgress, [0, 1], ['0%', reduced ? '0%' : '12%'])
  const scrollName = useTransform(scrollYProgress, [0, 1], ['0%', reduced ? '0%' : '-30%'])
  const scrollShadow = useTransform(scrollYProgress, [0, 1], ['0%', reduced ? '0%' : '20%'])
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

  const go = start ? 'show' : 'hide'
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

      {/* Pipe-and-cap shadow emerging from darkness */}
      <motion.div className="hero-shadow" style={{ x: shadowX, y: scrollShadow }} aria-hidden="true">
        <motion.div style={{ y: shadowY }}
          initial={{ opacity: 0, filter: 'blur(24px)', scale: 1.06 }}
          animate={start ? { opacity: 1, filter: 'blur(1.5px)', scale: 1 } : {}}
          transition={{ delay: d(0.9), duration: 2.6, ease: [0.16, 1, 0.3, 1] }}>
          <PipeShadow className="shadow-svg" />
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
          <span className="rule" />Operation Executive
        </motion.p>
        <motion.p className="hero-route" initial={{ opacity: 0 }} animate={start ? { opacity: 1 } : {}}
          transition={{ delay: d(1.3), duration: 1 }}>
          <span>Thalassery</span>
          <span className="route-line"><Aircraft className="route-plane" /></span>
          <span>Bengaluru</span>
          <span className="route-line"><Aircraft className="route-plane p2" /></span>
          <span>Dubai</span>
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={start ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: d(1.45), duration: 0.8, ease }}>
          <Magnetic>
            <button className="cta" onClick={onResume} data-cursor="cta">
              <span className="cta-fill" aria-hidden="true" />
              <span className="cta-text">View my resume</span>
              <ArrowUpRight size={18} strokeWidth={1.6} className="cta-icon" />
            </button>
          </Magnetic>
        </motion.div>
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
