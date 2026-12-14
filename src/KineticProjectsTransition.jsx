import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Flip } from 'gsap/Flip'

gsap.registerPlugin(ScrollTrigger, Flip)

const SENTENCE = 'I create experiences at the intersection of design and code.'
const HEADING = 'My projects'
const kineticOffsets = [-11, 8, -5, 12, -8, 6, -13, 5, 10, -7, 4, -10]
const titleOffsets = [300, 200, 420, 260, 170, 380, 240, 450, 300, 190, 340]
// Replace these paths to curate the images in the photographic sphere.
const PROJECT_IMAGES = [
  '/macbook-dashboard.png', '/tech-stack/frontend-engineering.png', '/tech-stack/backend.png',
  '/tech-stack/generative-ai.png', '/tech-stack/database.png', '/tech-stack/cloud-developer-tools.png',
  '/tech-stack/fullstack.png', '/portfolio-cards/projects.png', '/portfolio-cards/experience.png',
  '/portfolio-cards/tech-skills.png', '/education.png', '/linear.webp', '/patterns/floral-blue.png',
  '/patterns/cloud-scroll.png', '/patterns/pink-diamond.png', '/patterns/lotus-red.jpg',
  '/patterns/floral-teal.jpg', '/patterns/checked-multicolor.png',
]
const PROJECTS = [
  { name: 'Coding Interview Platform', image: '/macbook-dashboard.png' },
  { name: 'Disease Predictor & Geographic Mapper', image: '/tech-stack/backend.png' },
  { name: 'Medical Equipment Analyzer', image: '/tech-stack/database.png' },
]
const PROJECT_INDEX = []

export default function KineticProjectsTransition() {
  const sectionRef = useRef(null); const sentenceRef = useRef(null); const panelRef = useRef(null)
  const destinationRef = useRef(null); const titleCharsRef = useRef([]); const projectRefs = useRef([])
  const hoveredRef = useRef(null); const renderOrbitRef = useRef(() => {})
  const liquidRef = useRef(null); const liquidFillRef = useRef(null); const showcaseRef = useRef(null); const showcaseHeadingRef = useRef(null); const showcasePanelsRef = useRef([]); const scrollPositionRef = useRef(0); const indexRef = useRef(null); const indexCharsRef = useRef([])
  const [selectedProject, setSelectedProject] = useState(null); const [expandedIndex] = useState(null)

  const closeProject = () => {
    const panel = showcasePanelsRef.current[selectedProject]; if (!panel) return
    const state = Flip.getState(panel); setSelectedProject(null)
    requestAnimationFrame(() => { Flip.from(state, { duration: .82, ease: 'power2.inOut', absolute: true, scale: true }); window.scrollTo({ top: scrollPositionRef.current, behavior: 'instant' }) })
  }
  useEffect(() => {
    const onKeyDown = (event) => { if (event.key === 'Escape') closeProject() }
    window.addEventListener('keydown', onKeyDown); return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedProject])
  const openProject = (index) => {
    if (selectedProject !== null) return
    const panel = showcasePanelsRef.current[index]; if (!panel) return
    scrollPositionRef.current = window.scrollY; const state = Flip.getState(panel); setSelectedProject(index)
    requestAnimationFrame(() => Flip.from(state, { duration: 1.2, ease: 'power3.inOut', absolute: true, scale: true }))
  }
  const setHovered = (index) => { hoveredRef.current = index; renderOrbitRef.current() }

  useLayoutEffect(() => {
    const section = sectionRef.current; const sentence = sentenceRef.current; const panel = panelRef.current
    const destination = destinationRef.current; const titleChars = titleCharsRef.current.filter(Boolean); const cards = projectRefs.current.filter(Boolean)
    if (!section || !sentence || !panel || !destination || !titleChars.length || !cards.length) return undefined
    const context = gsap.context(() => {
      const sentenceChars = sentence.querySelectorAll('span'); const charYSetters = Array.from(sentenceChars, (character) => gsap.quickSetter(character, 'y', 'px')); const orbit = { reveal: 0, rotation: 0, collapse: 0 }
      const liquid = liquidRef.current; const liquidFill = liquidFillRef.current; const showcase = showcaseRef.current; const showcaseHeading = showcaseHeadingRef.current; const showcasePanels = showcasePanelsRef.current.filter(Boolean)
      let ambientPhase = 0; let lastTick = performance.now()
      const renderOrbit = () => {
        const width = window.innerWidth; const height = window.innerHeight
        cards.forEach((card, index) => {
          const goldenAngle = Math.PI * (3 - Math.sqrt(5)); const count = cards.length
          const latitude = Math.asin(-1 + 2 * (index + .5) / count); const longitude = index * goldenAngle + orbit.rotation
          const x3d = Math.cos(latitude) * Math.cos(longitude); const y3d = Math.sin(latitude); const z3d = Math.cos(latitude) * Math.sin(longitude)
          const depth = (z3d + 1) / 2; const targetX = (x3d * width * .34 - width * .08) * (1 - orbit.collapse); const targetY = y3d * height * .34 * (1 - orbit.collapse)
          const x = gsap.utils.interpolate((index % 4 - 1.5) * width * .07, targetX, orbit.reveal)
          const y = gsap.utils.interpolate(height * (1.03 + (index % 3) * .12), targetY, orbit.reveal)
          const isHovered = hoveredRef.current === index
          const baseScale = (.54 + depth * .58 + (isHovered ? .1 : 0)) * (.92 + orbit.reveal * .08)
          // Clear every orbit card before the white liquid card appears, so no image can sit behind it.
          const stackOpacity = gsap.utils.clamp(0, 1, 1 - Math.max(0, orbit.collapse - .42) * 4.4)
          gsap.set(card, { x, y, scale: gsap.utils.interpolate(baseScale, .9, orbit.collapse), autoAlpha: gsap.utils.interpolate(0, (.32 + depth * .68) * stackOpacity, orbit.reveal), zIndex: isHovered ? 400 : Math.round(depth * 100) })
        })
      }
      renderOrbitRef.current = renderOrbit
      const getTravel = () => -sentence.scrollWidth + Math.max(28, window.innerWidth * .04)
      const distortRightEdge = () => {
        const zoneStart = window.innerWidth * .68
        const zoneWidth = Math.max(1, window.innerWidth - zoneStart)
        sentenceChars.forEach((character, index) => {
          const strength = gsap.utils.clamp(0, 1, (character.getBoundingClientRect().left - zoneStart) / zoneWidth)
          charYSetters[index](kineticOffsets[index % kineticOffsets.length] * 4 * strength)
        })
      }
      gsap.set(sentence, { x: () => window.innerWidth }); gsap.set(sentenceChars, { y: 0 })
      gsap.set(destination, { autoAlpha: 0 }); gsap.set(titleChars, { y: (index) => titleOffsets[index] ?? 280, autoAlpha: 0, transformOrigin: '50% 100%' })
      gsap.set(cards, { transformPerspective: 1500, transformOrigin: '50% 50%' }); gsap.set([liquid, showcase], { autoAlpha: 0 }); gsap.set(liquidFill, { height: '0%' }); gsap.set(showcaseHeading, { y: 48, autoAlpha: 0 }); gsap.set(showcasePanels, { y: '125svh', autoAlpha: 1 }); renderOrbit()
      const timeline = gsap.timeline({ scrollTrigger: { trigger: section, start: 'top top', end: '+=3400%', pin: true, scrub: 1.25, anticipatePin: 1, invalidateOnRefresh: true } })
      timeline.to(sentence, { x: getTravel, duration: .98, ease: 'none', onUpdate: distortRightEdge }, 0)
        .set(sentenceChars, { y: 0 }, .99).to(panel, { yPercent: -101, duration: .38, ease: 'none' }, 1.02)
        .to(destination, { autoAlpha: 1, duration: .01 }, 1.42).to(titleChars, { y: 0, autoAlpha: 1, duration: .68, stagger: .018, ease: 'power4.out' }, 1.43)
        .to({}, { duration: .48 }, 2.15).to(orbit, { reveal: 1, duration: 1.5, ease: 'power3.out', onUpdate: renderOrbit }, 2.63)
        .to(orbit, { rotation: Math.PI * 3.25, duration: 4.5, ease: 'none', onUpdate: renderOrbit }, 4.05).to({}, { duration: 1.2 }, 8.55)
        .to(orbit, { collapse: 1, rotation: Math.PI * 3.45, duration: 2.1, ease: 'power2.inOut', onUpdate: renderOrbit }, 9.75)
        .to(cards, { autoAlpha: 0, duration: .16 }, 11.52).to(liquid, { autoAlpha: 1, duration: .08 }, 11.7)
        .to(liquidFill, { height: '100%', duration: 2.1, ease: 'none' }, 11.85)
        .to(liquid, { width: '100vw', height: '100svh', borderRadius: 0, duration: 1.25, ease: 'power3.inOut' }, 13.95)
        .to(showcase, { autoAlpha: 1, duration: .1 }, 15.05).to(showcaseHeading, { y: 0, autoAlpha: 1, duration: .55, ease: 'power3.out' }, 15.12)
        .to(showcasePanels, { y: (index) => `${42 + index * 13}svh`, duration: 2.4, stagger: .08, ease: 'power3.out' }, 16.05)
        .to(showcasePanels, { y: (index) => `${12 + index * 14}svh`, duration: 2.2, stagger: .08, ease: 'power2.inOut' }, 18.6).to({}, { duration: .6 }, 21)
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const tick = (now) => { const delta = Math.min(.05, (now - lastTick) / 1000); lastTick = now; if (orbit.reveal < .99) return; ambientPhase += delta * (hoveredRef.current === null ? .16 : .045); const previous = orbit.rotation; orbit.rotation += Math.sin(ambientPhase) * .0007; renderOrbit(); orbit.rotation = previous }
        gsap.ticker.add(tick); return () => gsap.ticker.remove(tick)
      }
      return undefined
    }, section)
    return () => { renderOrbitRef.current = () => {}; context.revert() }
  }, [])

  return <section className="kinetic-projects" id="my-projects" ref={sectionRef} aria-label="My projects">
    <div className="kinetic-projects__destination" ref={destinationRef} aria-hidden="true"><h2 className="kinetic-projects__heading">{Array.from(HEADING).map((character, index) => <span key={`${character}-${index}`} ref={(node) => { titleCharsRef.current[index] = node }}>{character === ' ' ? '\u00a0' : character}</span>)}</h2></div>
    <div className="project-orbit" aria-label="Project gallery">{PROJECT_IMAGES.map((image, index) => <img className="project-orbit__photo" ref={(node) => { projectRefs.current[index] = node }} key={`${image}-${index}`} src={image} alt="" loading="eager" decoding="async" onPointerEnter={() => setHovered(index)} onPointerLeave={() => setHovered(null)} />)}</div>
    <div className="project-liquid" ref={liquidRef} aria-hidden="true"><img src={PROJECT_IMAGES[0]} alt="" /><div className="project-liquid__fill" ref={liquidFillRef}><svg viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0,7 C15,2 30,10 48,5 C64,0 80,8 100,3 L100,10 L0,10 Z" /></svg></div></div>
    <div className="projects-showcase" ref={showcaseRef} aria-label="Selected projects"><h2 ref={showcaseHeadingRef}>Projects</h2><div className="projects-showcase__stack">{PROJECTS.map((project, index) => <button type="button" className={`projects-showcase__panel${selectedProject === index ? ' is-expanded' : ''}`} ref={(node) => { showcasePanelsRef.current[index] = node }} key={project.name} onClick={() => openProject(index)} aria-label={`Open ${project.name}`}><img src={project.image} alt="" /><span>{project.name}</span></button>)}</div></div>
    {selectedProject !== null && <div className="projects-showcase__overlay" role="dialog" aria-modal="true" aria-label={`${PROJECTS[selectedProject].name} project`}><button type="button" className="projects-showcase__backdrop" onClick={closeProject} aria-label="Close project" /><button type="button" className="projects-showcase__close" onClick={closeProject} aria-label="Close project">×</button></div>}
    <div className="projects-index" ref={indexRef}><h2>Projects</h2><div>{PROJECT_INDEX.map((name, nameIndex) => <p key={name}>{Array.from(name).map((character, index) => <span key={`${name}-${index}`} ref={(node) => { indexCharsRef.current[nameIndex * 32 + index] = node }}>{character === ' ' ? '\u00a0' : character}</span>)}</p>)}</div></div>
    {expandedIndex !== null && <div className="project-orbit__overlay" role="dialog" aria-modal="true" aria-label="Project image preview"><button type="button" className="project-orbit__backdrop" onClick={closeProject} aria-label="Close project preview" /><button type="button" className="project-orbit__close" onClick={closeProject} aria-label="Close project preview">×</button></div>}
    <div className="kinetic-projects__panel" ref={panelRef}><p className="kinetic-projects__sentence" ref={sentenceRef} aria-label={SENTENCE}>{Array.from(SENTENCE).map((character, index) => <span key={`${character}-${index}`} aria-hidden="true">{character === ' ' ? '\u00a0' : character}</span>)}</p></div>
  </section>
}
