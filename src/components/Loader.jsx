import { motion } from 'motion/react'
import { Aircraft, GlyphCrown, GlyphTower } from './Art'

const NAME = 'PRAJAY PRAKASH'

export default function Loader({ reduced }) {
  return (
    <motion.div className="loader" role="status" aria-label="Loading"
      initial={{ opacity: 1 }}
      exit={{ clipPath: 'inset(0% 0% 100% 0%)', transition: { duration: reduced ? 0.2 : 0.9, ease: [0.76, 0, 0.24, 1] } }}
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}>
      <div className="loader-name" aria-hidden="true">
        {NAME.split('').map((ch, i) => (
          <span className="loader-mask" key={i}>
            <motion.span
              initial={reduced ? { opacity: 0 } : { y: '110%' }}
              animate={reduced ? { opacity: 1 } : { y: '0%' }}
              transition={{ delay: reduced ? 0 : 0.05 + i * 0.035, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
              {ch === ' ' ? '\u00a0' : ch}
            </motion.span>
          </span>
        ))}
      </div>
      <div className="loader-bar"><motion.i initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
        transition={{ duration: reduced ? 0.3 : 1.25, ease: [0.65, 0, 0.35, 1] }} /></div>
      {/* Thalassery · Bengaluru · Dubai, told with glyphs */}
      <motion.p className="loader-meta" aria-hidden="true" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
        <GlyphCrown /><i /><Aircraft /><i /><GlyphTower />
      </motion.p>
    </motion.div>
  )
}
