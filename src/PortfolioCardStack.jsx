import { useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STACKS = [
  { title: 'Frontend Engineering', tagline: 'Design meets code.', art: 'ribbons', image: '/tech-stack/frontend-engineering.png', skills: ['JavaScript', 'TypeScript', 'HTML5', 'CSS/SCSS', 'Angular', 'React.js', 'Vue.js', 'GSAP'] },
  { title: 'Backend Development', tagline: 'Behind the interface.', art: 'glass', image: '/tech-stack/backend.png', skills: ['Python', 'Node.js', 'Express.js', 'Flask', 'RESTful API Design', 'CRUD Operations'] },
  { title: 'Generative AI & LLMs', tagline: 'Intelligence, engineered.', art: 'sphere', image: '/tech-stack/generative-ai.png', skills: ['OpenAI', 'Anthropic', 'Prompt Engineering', 'RAG', 'LangChain', 'Vector Search'] },
  { title: 'Database Architecture', tagline: 'Structure in complexity.', art: 'slabs', image: '/tech-stack/database.png', skills: ['SQL', 'PostgreSQL', 'MongoDB', 'MySQL', 'pgvector', 'Relational Data Modeling'] },
  { title: 'Cloud & Developer Tools', tagline: 'Built to scale.', art: 'orbit', image: '/tech-stack/cloud-developer-tools.png', skills: ['AWS', 'Docker', 'Git/GitHub', 'Postman'] },
  { title: 'Full-Stack & Security', tagline: 'Connected. Protected.', art: 'fortress', image: '/tech-stack/fullstack.png', skills: ['Full-Stack Development', 'JWT Authentication', 'Role-Based Access Control'] },
]

export default function PortfolioCardStack() {
  const sectionRef = useRef(null)
  const railRef = useRef(null)
  const cardRefs = useRef([])
  const wheelDistanceRef = useRef(0)
  const wheelLockedRef = useRef(false)
  const spotlightRef = useRef(null)
  const [activeCard, setActiveCard] = useState(null)
  const [expandedCard, setExpandedCard] = useState(null)
  const [progress, setProgress] = useState(0)

  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const context = gsap.context(() => {
      const heading = section.querySelector('.stack-gallery__heading span')
      const cards = cardRefs.current.filter(Boolean)
      const controls = section.querySelectorAll('.stack-gallery__control, .stack-gallery__progress')
      gsap.set(heading, { yPercent: 110, autoAlpha: 0 })
      gsap.set(cards, { y: 60, rotation: 3, autoAlpha: 0 })
      gsap.set(controls, { y: 16, autoAlpha: 0 })
      gsap.timeline({ scrollTrigger: { trigger: section, start: 'top 78%', once: true } })
        .to(heading, { yPercent: 0, autoAlpha: 1, duration: 0.72, ease: 'power4.out' })
        .to(cards, { y: 0, rotation: 0, autoAlpha: 1, duration: 0.78, stagger: 0.12, ease: 'power3.out' }, '-=0.28')
        .to(controls, { y: 0, autoAlpha: 1, duration: 0.38, stagger: 0.08, ease: 'power3.out' }, '-=0.26')
    }, section)
    return () => context.revert()
  }, [])

  useLayoutEffect(() => {
    const spotlight = document.querySelector('.stack-gallery__spotlight')
    if (!spotlight || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const backdrop = spotlight.querySelector('.stack-gallery__backdrop')
    const card = spotlight.querySelector('.stack-gallery__spotlight-card')
    const art = spotlight.querySelector('.stack-gallery__spotlight-art')
    const content = spotlight.querySelector('.stack-gallery__spotlight-content')
    const pieces = content?.querySelectorAll('small, h3, p, .stack-gallery__spotlight-divider, .stack-gallery__spotlight-label, li')
    const context = gsap.context(() => {
      gsap.set(backdrop, { autoAlpha: 0 })
      gsap.set(card, { autoAlpha: 0, y: 40, scale: .84, rotationY: -72, transformPerspective: 1400, transformOrigin: '50% 50%' })
      gsap.set(art, { scale: 1.12 })
      gsap.set(pieces, { autoAlpha: 0, y: 18 })
      gsap.timeline()
        .to(backdrop, { autoAlpha: 1, duration: .24, ease: 'power1.out' })
        .to(card, { autoAlpha: 1, y: 0, scale: 1, rotationY: 0, duration: .62, ease: 'power4.out' }, '<')
        .to(art, { scale: 1, duration: .72, ease: 'power3.out' }, '<+.06')
        .to(pieces, { autoAlpha: 1, y: 0, duration: .38, stagger: .055, ease: 'power3.out' }, '-=.32')
    }, spotlight)
    return () => context.revert()
  }, [expandedCard])

  const updateProgress = () => {
    const rail = railRef.current
    if (rail) setProgress(rail.scrollLeft / Math.max(1, rail.scrollWidth - rail.clientWidth))
  }
  const moveCarousel = (direction) => {
    const rail = railRef.current
    const card = rail?.querySelector('.stack-gallery__card')
    if (!rail || !card) return
    const gap = Number.parseFloat(window.getComputedStyle(rail).gap) || 0
    rail.scrollBy({ left: direction * (card.getBoundingClientRect().width + gap), behavior: 'smooth' })
  }
  const handleCarouselWheel = (event) => {
    const rail = railRef.current
    if (!rail || event.ctrlKey) return

    const verticalIntent = Math.abs(event.deltaY) >= Math.abs(event.deltaX)
    const delta = verticalIntent ? event.deltaY : event.deltaX
    const maximum = rail.scrollWidth - rail.clientWidth
    const atStart = rail.scrollLeft <= 1
    const atEnd = rail.scrollLeft >= maximum - 1
    const canMoveCarousel = (delta > 0 && !atEnd) || (delta < 0 && !atStart)

    if (!canMoveCarousel) return
    event.preventDefault()
    if (wheelLockedRef.current) return

    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1
    wheelDistanceRef.current += delta * unit
    if (Math.abs(wheelDistanceRef.current) < 42) return

    moveCarousel(wheelDistanceRef.current > 0 ? 1 : -1)
    wheelDistanceRef.current = 0
    wheelLockedRef.current = true
    // Deliberately pace vertical scrolling: one complete poster step at a time.
    window.setTimeout(() => { wheelLockedRef.current = false }, 900)
  }
  // Full-bleed artwork needs a stable frame; motion is kept on the card, not the image.
  const tiltCard = () => {}
  const resetTilt = () => {}
  const openCard = (index) => {
    if (expandedCard !== null) return
    const inner = cardRefs.current[index]?.querySelector('.stack-gallery__card-inner')
    if (!inner || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setExpandedCard(index)
      return
    }
    gsap.killTweensOf(inner)
    gsap.timeline()
      .set(inner, { transformPerspective: 1100, transformOrigin: '50% 50%' })
      .to(inner, { rotationY: -90, scale: .94, duration: .2, ease: 'power2.in' })
      .set(inner, { rotationY: 90 })
      .to(inner, { rotationY: 0, scale: 1, duration: .25, ease: 'power3.out', onComplete: () => setExpandedCard(index) })
  }
  const closeExpandedCard = () => {
    const spotlight = spotlightRef.current
    if (!spotlight || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setExpandedCard(null)
      return
    }
    const backdrop = spotlight.querySelector('.stack-gallery__backdrop')
    const card = spotlight.querySelector('.stack-gallery__spotlight-card')
    const content = spotlight.querySelector('.stack-gallery__spotlight-content')
    gsap.timeline({ onComplete: () => setExpandedCard(null) })
      .to(content, { autoAlpha: 0, y: 14, duration: .17, ease: 'power2.in' })
      .to(card, { autoAlpha: 0, y: 28, scale: .9, rotationY: 52, duration: .28, ease: 'power2.in' }, '<+.04')
      .to(backdrop, { autoAlpha: 0, duration: .2, ease: 'power1.in' }, '<')
  }
  const expandedStack = expandedCard === null ? null : STACKS[expandedCard]

  return <><section className="stack-gallery" ref={sectionRef} id="tech-stack" aria-labelledby="tech-stack-title" onWheel={handleCarouselWheel}>
    <div className="stack-gallery__intro"><p>Capability Index / 02</p><h2 className="stack-gallery__heading" id="tech-stack-title"><span>My Tech-Stack &amp;<br />Skills</span></h2><p>Six disciplines, one connected practice.</p></div>
    <div className="stack-gallery__viewport"><div className="stack-gallery__rail" ref={railRef} onScroll={updateProgress} onKeyDown={(event) => { if (event.key === 'ArrowRight') moveCarousel(1); if (event.key === 'ArrowLeft') moveCarousel(-1) }} tabIndex="0" aria-label="Technology skill cards">
      {STACKS.map((stack, index) => <article ref={(node) => { cardRefs.current[index] = node }} className={`stack-gallery__card stack-gallery__card--${stack.art} ${activeCard === index ? 'is-active' : ''}`} key={stack.title} onMouseEnter={() => setActiveCard(index)} onMouseLeave={() => { setActiveCard(null); resetTilt(index) }} onPointerMove={(event) => tiltCard(event, index)} onClick={() => openCard(index)}>
        <div className="stack-gallery__card-inner">
          <div className="stack-gallery__card-face stack-gallery__card-face--front"><div className="stack-gallery__art stack-gallery__art--image" aria-hidden="true"><img src={stack.image} alt="" /></div><div className="stack-gallery__copy"><small>{String(index + 1).padStart(2, '0')}</small><h3>{stack.title}</h3><ul>{stack.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul></div></div>
          <div className="stack-gallery__card-face stack-gallery__card-face--back"><button type="button" className="stack-gallery__close" aria-label="Close skill details" onClick={(event) => { event.stopPropagation(); setExpandedCard(null) }}>×</button><small>Toolkit / {String(index + 1).padStart(2, '0')}</small><h3>{stack.title}</h3><p>{stack.tagline}</p><ul>{stack.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul></div>
        </div>
      </article>)}
    </div></div>
    <div className="stack-gallery__footer"><div className="stack-gallery__progress"><i style={{ transform: `scaleX(${progress})` }} /></div><div className="stack-gallery__controls"><button className="stack-gallery__control" type="button" onClick={() => moveCarousel(-1)} aria-label="Previous skill cards">←</button><button className="stack-gallery__control" type="button" onClick={() => moveCarousel(1)} aria-label="Next skill cards">→</button></div></div>
  </section>{expandedStack && createPortal(<div className="stack-gallery__spotlight" role="dialog" aria-modal="true" aria-label={`${expandedStack.title} skills`}><button className="stack-gallery__backdrop" type="button" aria-label="Close skill details" onClick={() => setExpandedCard(null)} /><div className="stack-gallery__spotlight-card"><div className="stack-gallery__spotlight-art" style={{ backgroundImage: `url(${expandedStack.image})` }} /><button type="button" className="stack-gallery__close" aria-label="Close skill details" onClick={() => setExpandedCard(null)}>×</button><div className="stack-gallery__spotlight-content"><small>Selected toolkit / {String(expandedCard + 1).padStart(2, '0')}</small><h3>{expandedStack.title}</h3><p>{expandedStack.tagline}</p><div className="stack-gallery__spotlight-divider" /><span className="stack-gallery__spotlight-label">Tools &amp; expertise</span><ul>{expandedStack.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul></div></div></div>, document.body)}</>
}
