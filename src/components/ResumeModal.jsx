import { useEffect, useRef, useState, useCallback } from 'react'
import { motion } from 'motion/react'
import { X, Download, ExternalLink } from 'lucide-react'
import { RESUME_URL } from '../data.jsx'

// Renders the actual PDF with pdf.js so the preview works on Android/iOS where inline PDF iframes fail.
export default function ResumeModal({ onClose }) {
  const holder = useRef(null)
  const closeBtn = useRef(null)
  const [state, setState] = useState('loading') // loading | ready | error

  const render = useCallback(async (cancelled) => {
    try {
      const pdfjs = await import('pdfjs-dist')
      const workerUrl = (await import('pdfjs-dist/build/pdf.worker.min.mjs?url')).default
      pdfjs.GlobalWorkerOptions.workerSrc = workerUrl
      const doc = await pdfjs.getDocument(RESUME_URL).promise
      if (cancelled.current) return
      const el = holder.current
      el.innerHTML = ''
      const width = Math.min(el.clientWidth || 800, 1000)
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5)
      for (let n = 1; n <= doc.numPages; n++) {
        const page = await doc.getPage(n)
        const base = page.getViewport({ scale: 1 })
        const scale = width / base.width
        const vp = page.getViewport({ scale: scale * dpr })
        const canvas = document.createElement('canvas')
        canvas.width = vp.width; canvas.height = vp.height
        canvas.style.width = width + 'px'; canvas.style.height = (vp.height / dpr) + 'px'
        canvas.className = 'pdf-page'
        canvas.setAttribute('role', 'img'); canvas.setAttribute('aria-label', `Resume page ${n}`)
        el.appendChild(canvas)
        await page.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise
        if (cancelled.current) return
      }
      setState('ready')
    } catch (e) {
      console.error(e)
      if (!cancelled.current) setState('error')
    }
  }, [])

  useEffect(() => {
    const cancelled = { current: false }
    render(cancelled)
    const prev = document.activeElement
    closeBtn.current?.focus()
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      cancelled.current = true
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      prev?.focus?.()
    }
  }, [render, onClose])

  return (
    <motion.div className="modal" role="dialog" aria-modal="true" aria-labelledby="resume-title"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.35 } }}>
      <div className="modal-scrim" onClick={onClose} />
      <motion.div className="modal-sheet"
        initial={{ clipPath: 'inset(100% 0 0 0)' }} animate={{ clipPath: 'inset(0% 0 0 0)' }}
        exit={{ clipPath: 'inset(0% 0% 100% 0%)' }} transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}>
        <header className="modal-head">
          <div>
            <p className="eyebrow">Resume</p>
            <h2 id="resume-title">Prajay Prakash</h2>
          </div>
          <div className="modal-actions">
            <a className="btn btn-solid" href={RESUME_URL} download="Prajay_Prakash_Resume.pdf" data-cursor="link">
              <Download size={16} strokeWidth={1.8} /> <span>Download resume</span>
            </a>
            <a className="btn btn-ghost hide-sm" href={RESUME_URL} target="_blank" rel="noopener noreferrer" data-cursor="link">
              <ExternalLink size={16} strokeWidth={1.8} /> <span>Open PDF</span>
            </a>
            <button ref={closeBtn} className="icon-btn" onClick={onClose} aria-label="Close resume" data-cursor="link">
              <X size={20} strokeWidth={1.6} />
            </button>
          </div>
        </header>
        <div className="modal-body" data-lenis-prevent>
          {state === 'loading' && (
            <div className="pdf-loading" role="status">
              <span className="pdf-loading-bar"><i /></span>
              <span>Loading resume</span>
            </div>
          )}
          {state === 'error' && (
            <div className="pdf-error">
              <p>The preview couldn't load on this device.</p>
              <div className="pdf-error-actions">
                <a className="btn btn-solid" href={RESUME_URL} target="_blank" rel="noopener noreferrer">
                  <ExternalLink size={16} /> Open the PDF
                </a>
                <a className="btn btn-ghost" href={RESUME_URL} download="Prajay_Prakash_Resume.pdf">
                  <Download size={16} /> Download
                </a>
              </div>
            </div>
          )}
          <div ref={holder} className={`pdf-holder ${state === 'ready' ? 'is-ready' : ''}`} />
        </div>
      </motion.div>
    </motion.div>
  )
}
