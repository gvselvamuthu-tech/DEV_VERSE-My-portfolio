import { useEffect, useRef, useState } from 'react'
import Icon from './Icon'

// Reusable modal: Esc, outside click, close button, scroll lock, focus trap + restore.
export default function Modal({ open, onClose, label, wide, children }) {
  const [show, setShow] = useState(open)
  const [out, setOut] = useState(false)
  const box = useRef(null)
  const last = useRef(null)

  useEffect(() => {
    if (open) { setShow(true); setOut(false); return }
    if (show) { setOut(true); const t = setTimeout(() => setShow(false), 220); return () => clearTimeout(t) }
  }, [open])

  useEffect(() => {
    if (!open) return
    last.current = document.activeElement
    document.body.style.overflow = 'hidden'
    const key = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && box.current) {
        const f = box.current.querySelectorAll('button:not([disabled]), a[href], input, textarea')
        if (!f.length) return
        const a = f[0], b = f[f.length - 1]
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); b.focus() }
        else if (!e.shiftKey && document.activeElement === b) { e.preventDefault(); a.focus() }
      }
    }
    document.addEventListener('keydown', key)
    return () => { document.removeEventListener('keydown', key); document.body.style.overflow = ''; last.current?.focus?.() }
  }, [open])

  if (!show) return null
  return (
    <div className={'backdrop' + (out ? ' out' : '')} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={'modal' + (wide ? ' wide' : '')} role="dialog" aria-modal="true" aria-label={label} ref={box}>
        <button className="x" onClick={onClose} aria-label="Close"><Icon n="close" /></button>
        {children}
      </div>
    </div>
  )
}
