import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function EducationSection() {
  const sectionRef = useRef(null)
  const arrowRef = useRef(null)
  const moveX = useRef(null)
  const moveY = useRef(null)
  const [isOpen, setIsOpen] = useState(false)

  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined
    const context = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const topDivider = section.querySelector('.education-divider--top')
      const bottomDivider = section.querySelector('.education-divider--bottom')
      const labels = section.querySelectorAll('.education-section__label')
      const degree = section.querySelector('.education-degree')
      const lines = section.querySelectorAll('.education-headline__mask > span')
      const index = section.querySelector('.education-index')
      const footer = section.querySelectorAll('.education-footer > *')
      gsap.set([topDivider, bottomDivider], { scaleX: 0 })
      gsap.set(labels, { autoAlpha: 0, y: 10 })
      gsap.set(degree, { autoAlpha: 0, y: 12 })
      gsap.set(lines, { autoAlpha: 0, yPercent: 110 })
      gsap.set([index, ...footer], { autoAlpha: 0, y: 12 })
      gsap.timeline({ scrollTrigger: { trigger: section, start: 'top 88%', once: true } })
        .to(topDivider, { scaleX: 1, duration: 0.3, ease: 'power3.inOut' })
        .to(labels, { autoAlpha: 1, y: 0, duration: 0.2, stagger: 0.04, ease: 'power3.out' }, '-=0.12')
        .to(degree, { autoAlpha: 1, y: 0, duration: 0.22, ease: 'power3.out' }, '-=0.08')
        .to(lines, { autoAlpha: 1, yPercent: 0, duration: 0.42, stagger: 0.06, ease: 'power4.out' }, '-=0.08')
        .to(index, { autoAlpha: 1, y: 0, duration: 0.25, ease: 'power3.out' }, '-=0.28')
        .to(bottomDivider, { scaleX: 1, duration: 0.28, ease: 'power3.inOut' }, '-=0.1')
        .to(footer, { autoAlpha: 1, y: 0, duration: 0.22, stagger: 0.04, ease: 'power3.out' }, '-=0.1')
      gsap.to(index, { y: 26, ease: 'none', scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true } })
    }, section)
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && arrowRef.current) {
      moveX.current = gsap.quickTo(arrowRef.current, 'x', { duration: 0.3, ease: 'power3.out' })
      moveY.current = gsap.quickTo(arrowRef.current, 'y', { duration: 0.3, ease: 'power3.out' })
    }
    return () => context.revert()
  }, [])

  const handleMagnet = (event) => {
    if (!moveX.current || !moveY.current) return
    const bounds = event.currentTarget.getBoundingClientRect()
    moveX.current((event.clientX - bounds.left - bounds.width / 2) * 0.2)
    moveY.current((event.clientY - bounds.top - bounds.height / 2) * 0.2)
  }

  return <section ref={sectionRef} className={`education-section ${isOpen ? 'is-details-open' : ''}`} id="education" aria-labelledby="education-title">
    <div className="education-section__topline"><p className="education-section__label"><i aria-hidden="true" />The Foundation</p><p className="education-section__label">Education / 01</p></div>
    <div className="education-divider education-divider--top" />
    <div className="education-main">
      <div className="education-degree"><i aria-hidden="true" /><p>Bachelor of Technology</p></div>
      <div className="education-headline" id="education-title"><div className="education-headline__mask"><span>Computer</span></div><div className="education-headline__mask"><span>Science</span></div><div className="education-headline__mask education-headline__mask--serif"><span>&amp; Engineering.</span></div></div>
      <span className="education-index" aria-hidden="true">01.</span>
      <div className="education-visuals" aria-hidden="true"><img className="education-visuals__lamp" src="/lamp.png" alt="" /><img className="education-visuals__word" src="/education.png" alt="" /></div>
    </div>
    <div className="education-divider education-divider--bottom" />
    <div className="education-footer"><p>2022 — 2026</p><p>Vellore Institute of Technology, Bhopal</p><button ref={arrowRef} className="education-arrow" type="button" aria-label="Toggle academic details" aria-expanded={isOpen} onPointerMove={handleMagnet} onPointerLeave={() => { moveX.current?.(0); moveY.current?.(0) }} onClick={() => setIsOpen((open) => !open)}><span className="education-arrow__diagonal" aria-hidden="true">↗</span><span className="education-arrow__straight" aria-hidden="true">→</span></button></div>
    <div className="education-details" aria-hidden={!isOpen}><div><p className="education-details__summary">Built a strong foundation in algorithms, data structures, databases, operating systems and software engineering. Through projects and collaborative work, I learned to turn technical ideas into reliable, user-focused digital solutions.</p></div></div>
  </section>
}
