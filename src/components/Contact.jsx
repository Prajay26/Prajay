import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, FileText } from 'lucide-react'
import { LINKS } from '../data.jsx'
import Magnetic from './Magnetic'

const ease = [0.22, 1, 0.36, 1]

export default function Contact({ onResume }) {
  const reduced = useReducedMotion()
  const direct = LINKS.filter((l) => ['email', 'phone', 'whatsapp'].includes(l.id))
  return (
    <section className="contact" aria-labelledby="contact-heading">
      <div className="contact-inner">
        <motion.div className="contact-resume" initial={reduced ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.9, ease }}>
          <p className="eyebrow"><span className="rule" />Resume &amp; contact</p>
          <h2 id="contact-heading" className="sr-only">Resume and contact</h2>
          <Magnetic strength={0.2}>
            <button className="resume-big" onClick={onResume} data-cursor="cta">
              <FileText size={22} strokeWidth={1.4} className="rb-icon" />
              <span className="rb-text">View my resume</span>
              <span className="rb-arrow"><ArrowUpRight size={26} strokeWidth={1.4} /></span>
            </button>
          </Magnetic>
        </motion.div>

        <ul className="contact-list">
          {direct.map(({ id, label, href, value, Icon, external }, i) => (
            <motion.li key={id} initial={reduced ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }} transition={{ delay: i * 0.08, duration: 0.7, ease }}>
              <a href={href} className={`contact-link cl-${id}`} data-cursor="link"
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                <Icon size={18} strokeWidth={1.5} />
                <span className="cl-label">{label}</span>
                <span className="cl-value">{value || '+971 54 320 9973'}</span>
                <ArrowUpRight size={16} strokeWidth={1.5} className="cl-arrow" />
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
