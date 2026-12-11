import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

const PRIMARY_LINKS = [
  ['01', 'EDUCATION', '#education'],
  ['02', 'WORK EXPERIENCE', '#work-experience'],
  ['03', 'PROJECTS', '#projects'],
  ['04', 'CONTACT', 'mailto:hello@saanvisharma.dev'],
]

const SECONDARY_LINKS = [
  ['GITHUB', 'https://github.com/'],
  ['LINKEDIN', 'https://www.linkedin.com/'],
]

export default function EditorialHeader() {
  const [isOpen, setIsOpen] = useState(false)
  const overlayRef = useRef(null)
  const menuButtonRef = useRef(null)
  const firstLinkRef = useRef(null)
  const primaryRefs = useRef([])
  const secondaryRefs = useRef([])
  const labelRefs = useRef([])
  const timelineRef = useRef(null)
  const pendingNavigation = useRef(null)
  const closeMenuRef = useRef(null)

  const completeNavigation = useCallback(() => {
    const destination = pendingNavigation.current
    pendingNavigation.current = null
    if (!destination) return
    if (destination.startsWith('mailto:')) {
      window.location.href = destination
      return
    }
    window.history.pushState(null, '', destination)
    window.dispatchEvent(new CustomEvent('portfolio:scroll-to', { detail: { selector: destination } }))
  }, [])

  const closeMenu = useCallback((destination) => {
    if (!isOpen || timelineRef.current?.isActive()) return
    pendingNavigation.current = destination || null
    const overlay = overlayRef.current
    const primary = primaryRefs.current.filter(Boolean)
    const secondary = secondaryRefs.current.filter(Boolean)
    const labels = labelRefs.current.filter(Boolean)
    const timeline = gsap.timeline({
      onComplete: () => {
        setIsOpen(false)
        window.dispatchEvent(new CustomEvent('portfolio:menu-state', { detail: { open: false } }))
        completeNavigation()
        menuButtonRef.current?.focus()
      },
    })
    timelineRef.current = timeline
    timeline
      .to(secondary, { yPercent: 110, opacity: 0, duration: 0.22, stagger: 0.05, ease: 'power3.in' })
      .to(primary, { yPercent: 110, opacity: 0, duration: 0.32, stagger: { each: 0.05, from: 'end' }, ease: 'power4.in' }, '<+=0.02')
      .to(labels, { opacity: 0, duration: 0.16 }, '<')
      .to(overlay, { clipPath: 'inset(0 0 100% 0)', duration: 0.74, ease: 'power4.inOut' }, '>-0.08')
  }, [isOpen, completeNavigation])

  const openMenu = () => {
    if (timelineRef.current?.isActive()) return
    window.dispatchEvent(new CustomEvent('portfolio:menu-state', { detail: { open: true } }))
    setIsOpen(true)
  }

  useEffect(() => {
    closeMenuRef.current = closeMenu
  }, [closeMenu])

  useLayoutEffect(() => {
    const overlay = overlayRef.current
    const primary = primaryRefs.current.filter(Boolean)
    const secondary = secondaryRefs.current.filter(Boolean)
    const labels = labelRefs.current.filter(Boolean)
    if (!overlay) return undefined

    if (!isOpen) {
      gsap.set(overlay, { clipPath: 'inset(0 0 100% 0)' })
      return undefined
    }

    const context = gsap.context(() => {
      gsap.set(overlay, { clipPath: 'inset(0 0 100% 0)' })
      gsap.set(primary, { yPercent: 110, opacity: 0 })
      gsap.set(secondary, { yPercent: 110, opacity: 0 })
      gsap.set(labels, { opacity: 0 })
      const timeline = gsap.timeline({
        onComplete: () => firstLinkRef.current?.focus(),
      })
      timelineRef.current = timeline
      timeline
        .to(overlay, { clipPath: 'inset(0 0 0% 0)', duration: 0.76, ease: 'power4.inOut' })
        .to(labels, { opacity: 1, duration: 0.24, ease: 'power2.out' }, '-=0.34')
        .to(primary, { yPercent: 0, opacity: 1, duration: 0.65, stagger: 0.085, ease: 'power4.out' }, '-=0.23')
        .to(secondary, { yPercent: 0, opacity: 1, duration: 0.52, stagger: 0.08, ease: 'power4.out' }, '-=0.46')
    }, overlay)

    return () => context.revert()
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return undefined
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const escape = (event) => {
      if (event.key === 'Escape') closeMenuRef.current?.()
    }
    window.addEventListener('keydown', escape)
    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', escape)
    }
  }, [isOpen])

  const dimSiblings = (target) => {
    const links = primaryRefs.current.filter(Boolean)
    gsap.to(links, { opacity: 0.42, x: 0, duration: 0.24, ease: 'power2.out', overwrite: 'auto' })
    gsap.to(target, { opacity: 1, x: 8, duration: 0.28, ease: 'power3.out', overwrite: 'auto' })
  }

  const restoreLinks = () => gsap.to(primaryRefs.current.filter(Boolean), { opacity: 1, x: 0, duration: 0.28, ease: 'power2.out', overwrite: 'auto' })

  return (
    <>
      <header className={`editorial-header ${isOpen ? 'is-open' : ''}`}>
        <span>PORTFOLIO</span>
        <a className="editorial-name" href="#top" aria-label="Back to top">
          <span className="editorial-name__track" aria-hidden="true">
            <span>SAANVI SHARMA</span>
            <span>I BUILD THOUGHTFUL DIGITAL EXPERIENCES.</span>
          </span>
        </a>
        <button ref={menuButtonRef} type="button" aria-expanded={isOpen} aria-controls="editorial-menu" onClick={isOpen ? () => closeMenu() : openMenu}>
          <span className="editorial-button-mask"><span>{isOpen ? 'CLOSE' : 'MENU'}</span></span>
        </button>
      </header>
      <aside ref={overlayRef} id="editorial-menu" className={`editorial-menu ${isOpen ? 'is-open' : ''}`} aria-hidden={!isOpen} aria-label="Site navigation" inert={!isOpen ? '' : undefined}>
        <span ref={(node) => { labelRefs.current[0] = node }} className="editorial-menu__explore">Explore</span>
        <nav className="editorial-menu__primary" aria-label="Primary navigation" onMouseLeave={restoreLinks}>
          {PRIMARY_LINKS.map(([index, label, href], position) => (
            <div className="editorial-menu__mask" key={label}>
              <a
                ref={(node) => { primaryRefs.current[position] = node; if (position === 0) firstLinkRef.current = node }}
                href={href}
                onMouseEnter={(event) => dimSiblings(event.currentTarget)}
                onFocus={(event) => dimSiblings(event.currentTarget)}
                onClick={(event) => { event.preventDefault(); closeMenu(href) }}
              >
                <small>{index}</small>{label}
              </a>
            </div>
          ))}
        </nav>
        <section className="editorial-menu__secondary" aria-label="Elsewhere">
          <span ref={(node) => { labelRefs.current[1] = node }}>Elsewhere</span>
          {SECONDARY_LINKS.map(([label, href], position) => (
            <div className="editorial-menu__secondary-mask" key={label}>
              <a ref={(node) => { secondaryRefs.current[position] = node }} href={href} target="_blank" rel="noreferrer">{label}</a>
            </div>
          ))}
        </section>
      </aside>
    </>
  )
}
