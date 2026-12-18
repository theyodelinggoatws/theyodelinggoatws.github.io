import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

// Full-screen image viewer shared by the gallery and poster wall.
// Closes on backdrop click, the X button, or the Escape key, and
// locks page scroll while open.
function Lightbox({ src, alt, onClose, maxWidthClass = 'max-w-6xl' }) {
  const closeRef = useRef(null)
  // Keep the latest onClose without re-running the effect on every render
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  useEffect(() => {
    if (!src) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') onCloseRef.current()
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKey)
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKey)
    }
  }, [src])

  if (!src) return null

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      onClick={onClose}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-10"
        aria-label="Close"
      >
        <X size={32} />
      </button>
      <div className={`${maxWidthClass} w-full max-h-full flex justify-center`} onClick={(e) => e.stopPropagation()}>
        <img
          src={src}
          alt={alt}
          className="max-w-full max-h-[90vh] w-auto h-auto object-contain rounded-lg shadow-2xl"
        />
      </div>
    </div>
  )
}

export default Lightbox
