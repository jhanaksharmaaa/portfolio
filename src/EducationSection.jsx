import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function EducationSection() {
  const sectionRef = useRef(null)
  const arrowRef = useRef(null)
  const moveX = useRef(null)
  const moveY = useRef(null)
  const posterRigRef = useRef(null)
  const posterDescentRef = useRef(null)
  const posterPendulumRef = useRef(null)
  const leftClipRef = useRef(null)
  const rightClipRef = useRef(null)
  const leftWireRef = useRef(null)
  const rightWireRef = useRef(null)
  const posterPaperRef = useRef(null)
  const [isOpen, setIsOpen] = useState(false)

  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const context = gsap.context(() => {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const topDivider = section.querySelector('.education-divider--top')
      const bottomDivider = section.querySelector('.education-divider--bottom')
      const labels = section.querySelectorAll('.education-section__label')
      const degree = section.querySelector('.education-degree')
      const lines = section.querySelectorAll('.education-headline__mask > span')
      const footer = section.querySelectorAll('.education-footer > *')

      if (reducedMotion) {
        gsap.set([topDivider, bottomDivider], { scaleX: 1 })
        gsap.set([...labels, degree, ...lines, ...footer], { clearProps: 'all' })
        return
      }

      gsap.set([topDivider, bottomDivider], { scaleX: 0 })
      gsap.set(labels, { autoAlpha: 0, y: 10 })
      gsap.set(degree, { autoAlpha: 0, y: 12 })
      gsap.set(lines, { autoAlpha: 0, yPercent: 110 })
      gsap.set(footer, { autoAlpha: 0, y: 10 })

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          once: true,
        },
      })

      timeline
        .to(topDivider, { scaleX: 1, duration: 0.52, ease: 'power3.inOut' })
        .to(labels, { autoAlpha: 1, y: 0, duration: 0.32, stagger: 0.06, ease: 'power3.out' }, '-=0.22')
        .to(degree, { autoAlpha: 1, y: 0, duration: 0.38, ease: 'power3.out' }, '-=0.14')
        .to(lines, { autoAlpha: 1, yPercent: 0, duration: 0.68, stagger: 0.09, ease: 'power4.out' }, '-=0.17')
        .to(bottomDivider, { scaleX: 1, duration: 0.46, ease: 'power3.inOut' }, '-=0.22')
        .to(footer, { autoAlpha: 1, y: 0, duration: 0.34, stagger: 0.06, ease: 'power3.out' }, '-=0.22')

    }, section)

    const canUseMagnet = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (canUseMagnet && arrowRef.current) {
      moveX.current = gsap.quickTo(arrowRef.current, 'x', { duration: 0.35, ease: 'power3.out' })
      moveY.current = gsap.quickTo(arrowRef.current, 'y', { duration: 0.35, ease: 'power3.out' })
    }

    return () => context.revert()
  }, [])

  const handleMagnet = (event) => {
    if (!moveX.current || !moveY.current) return
    const bounds = event.currentTarget.getBoundingClientRect()
    moveX.current((event.clientX - (bounds.left + bounds.width / 2)) * 0.22)
    moveY.current((event.clientY - (bounds.top + bounds.height / 2)) * 0.22)
  }

  const resetMagnet = () => {
    moveX.current?.(0)
    moveY.current?.(0)
  }

  const nudgePoster = () => {}
  const settlePoster = () => {}

  return (
    <section ref={sectionRef} className={`education-section ${isOpen ? 'is-details-open' : ''}`} id="education" aria-labelledby="education-title">
      <div className="education-section__topline">
        <p className="education-section__label">Education Index / 01</p>
        <p className="education-section__label">Education / 01</p>
      </div>
      <div className="education-divider education-divider--top" />

      <div className="education-main">
        <div className="education-degree"><i aria-hidden="true" /><p>Bachelor of Technology</p></div>
        <div className="education-headline" id="education-title">
          <div className="education-headline__mask"><span>Computer</span></div>
          <div className="education-headline__mask"><span>Science</span></div>
          <div className="education-headline__mask education-headline__mask--serif"><span>&amp; Engineering.</span></div>
        </div>
        <div className="education-poster-rig" ref={posterRigRef} aria-label="Computer Science and Engineering exhibition poster" onPointerEnter={nudgePoster} onPointerLeave={settlePoster}>
          <svg className="education-poster-wires" viewBox="0 0 340 540" preserveAspectRatio="none" aria-hidden="true">
            <circle cx="74" cy="3" r="3" /><circle cx="266" cy="3" r="3" />
            <line ref={leftWireRef} x1="74" y1="3" x2="74" y2="3" />
            <line ref={rightWireRef} x1="266" y1="3" x2="266" y2="3" />
          </svg>
          <div className="education-poster-descent" ref={posterDescentRef}>
            <div className="education-poster-pendulum" ref={posterPendulumRef}>
              <svg className="education-binder-clip education-binder-clip--left" ref={leftClipRef} viewBox="0 0 38 34" aria-hidden="true"><path d="M10 17V7c0-7 18-7 18 0v10M7 18l2 11h20l2-11z" fill="#151515" stroke="#050505" strokeWidth="1.2" /><path d="M10 17V7c0-7 18-7 18 0v10M13 17V8c0-4 12-4 12 0v9" fill="none" stroke="#bfc1c2" strokeWidth="1.15" /><path d="M10 20h18" stroke="#707174" strokeWidth="1" /></svg>
              <svg className="education-binder-clip education-binder-clip--right" ref={rightClipRef} viewBox="0 0 38 34" aria-hidden="true"><path d="M10 17V7c0-7 18-7 18 0v10M7 18l2 11h20l2-11z" fill="#151515" stroke="#050505" strokeWidth="1.2" /><path d="M10 17V7c0-7 18-7 18 0v10M13 17V8c0-4 12-4 12 0v9" fill="none" stroke="#bfc1c2" strokeWidth="1.15" /><path d="M10 20h18" stroke="#707174" strokeWidth="1" /></svg>
              <svg className="education-exhibition-poster" ref={posterPaperRef} viewBox="0 0 300 400" role="img" aria-label="The Art of Computing, Computer Science and Engineering">
                <defs>
                  <filter id="poster-grain"><feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="2" result="noise" /><feColorMatrix in="noise" type="saturate" values="0" /><feComponentTransfer><feFuncA type="table" tableValues="0 .045" /></feComponentTransfer><feBlend in="SourceGraphic" mode="multiply" /></filter>
                  <clipPath id="poster-art-crop"><rect width="300" height="318" /></clipPath>
                </defs>
                <rect width="300" height="400" fill="#f6eedb" />
                <g clipPath="url(#poster-art-crop)" style={{ mixBlendMode: 'multiply' }}>
                  <text x="-56" y="236" fill="#00b8d6" fontSize="306" fontWeight="900" fontFamily="Arial Black, Arial, sans-serif" transform="rotate(-8 95 170)">C</text>
                  <text x="34" y="287" fill="#ec197d" fontSize="322" fontWeight="700" fontFamily="Georgia, serif" fontStyle="italic" transform="rotate(-18 156 184)">S</text>
                  <text x="158" y="190" fill="#5a2696" fontSize="245" fontWeight="900" fontFamily="Arial Narrow, Arial, sans-serif" transform="rotate(10 215 140) scale(1 .94)">E</text>
                  <path d="M18 42L279 17" stroke="#ec197d" strokeWidth="9" opacity=".68" />
                  <circle cx="252" cy="267" r="27" fill="#00b8d6" opacity=".72" />
                </g>
                <text x="280" y="334" fill="#17131d" fontSize="8.5" fontWeight="700" fontFamily="Arial, sans-serif" textAnchor="end">THE ART OF COMPUTING.</text>
                <text x="280" y="348" fill="#17131d" fontSize="6.7" fontFamily="Arial, sans-serif" textAnchor="end">COMPUTER SCIENCE &amp; ENGINEERING</text>
                <text x="20" y="360" fill="#ed2084" fontSize="10" fontWeight="700" fontFamily="Arial, sans-serif">2022 — 2026</text>
                <text x="280" y="360" fill="#00aeca" fontSize="8" fontWeight="700" fontFamily="Arial, sans-serif" textAnchor="end">SAANVI SHARMA</text>
                <rect width="300" height="400" fill="transparent" filter="url(#poster-grain)" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="education-image-wrap"><img src="/education.png" alt="Education artwork" /></div>
      <div className="education-lamp-wrap"><img src="/lamp.png" alt="Desk lamp and books illustration" /></div>
      <div className="education-divider education-divider--bottom" />
      <div className="education-footer">
        <p>2022 to 2026</p>
        <p>Vellore Institute of Technology, Bhopal</p>
        <button
          ref={arrowRef}
          className="education-arrow"
          type="button"
          aria-label="Toggle academic details"
          aria-expanded={isOpen}
          onPointerMove={handleMagnet}
          onPointerLeave={resetMagnet}
          onClick={() => setIsOpen((open) => !open)}
        >
          <span aria-hidden="true">↗</span>
        </button>
      </div>
      <div className="education-details" aria-hidden={!isOpen}>
        <div>
          <p className="education-details__summary">Studied the foundations of computing: algorithms, data structures, databases and operating systems, along with software engineering, networks and intelligent systems. Applied those foundations to build reliable, user-centred digital products.</p>
        </div>
      </div>
    </section>
  )
}
