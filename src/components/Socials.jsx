import { motion } from 'motion/react'
import { LINKS } from '../data.jsx'

export default function Socials({ variant = 'hero', delay = 0, reduced }) {
  return (
    <ul className={`socials socials-${variant}`} aria-label="Social and contact links">
      {LINKS.map(({ id, label, href, Icon, external }, i) => (
        <motion.li key={id} style={{ '--i': i }}
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: delay + i * 0.07, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
          <a className={`social social-${id}`} href={href} data-cursor="link"
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            aria-label={external ? `${label} (opens in a new tab)` : label}>
            <span className="social-icon"><Icon size={26} strokeWidth={1.7} /></span>
            <span className="social-label">{label}</span>
          </a>
        </motion.li>
      ))}
    </ul>
  )
}
