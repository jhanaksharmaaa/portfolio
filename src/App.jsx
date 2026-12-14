import { useEffect, useRef, useState } from 'react'
import LocomotiveScroll from 'locomotive-scroll'
import GalleryTunnel from './GalleryTunnel'
import VectorWordmark from './VectorWordmark'
import MacbookScrollDemo from './MacbookScrollDemo'
import PortfolioCardStack from './PortfolioCardStack'
import EditorialHeader from './EditorialHeader'
import EducationSection from './EducationSection'
import KineticProjectsTransition from './KineticProjectsTransition'
import './App.css'

const PRELOADER_DURATION = 2000
const CAROUSEL_EXIT_DURATION = 1050
const CRITICAL_TUNNEL_ASSET = '/patterns/floral-blue.png'
const TUNNEL_COLORS = ['#ffffff', '#ffffff', '#fafafa', '#f4f4f4', '#ffffff']
const TUNNEL_IMAGES = [
  '/patterns/floral-blue.png',
  '/patterns/cloud-scroll.png',
  '/patterns/pink-diamond.png',
  '/patterns/paisley-burgundy.png',
  '/patterns/floral-olive.png',
  '/patterns/yellow-tie-dye.png',
  '/patterns/checked-multicolor.png',
  '/patterns/lotus-red.jpg',
  '/patterns/cats-red.jpg',
  '/patterns/floral-teal.jpg',
  '/patterns/lotus-indigo.jpg',
]

function preloadCriticalAsset(src, timeout = 750) {
  return new Promise((resolve) => {
    const image = new Image()
    let settled = false
    const finish = () => {
      if (settled) return
      settled = true
      window.clearTimeout(timeoutId)
      resolve()
    }
    const timeoutId = window.setTimeout(finish, timeout)
    image.onload = finish
    image.onerror = finish
    image.decoding = 'async'
    image.src = src
  })
}

function App() {
  const [progress, setProgress] = useState(0)
  // Each browser visit starts with the loading experience before entering the portfolio.
  const [screen, setScreen] = useState('loader')
  const frame = useRef()
  const smoothScroll = useRef(null)
  const displayedProgress = Math.max(0, Math.min(100, Math.trunc(progress)))

  useEffect(() => {
    if (screen !== 'loader') return undefined

    let active = true
    let criticalReady = false
    const startedAt = performance.now()

    preloadCriticalAsset(CRITICAL_TUNNEL_ASSET).then(() => {
      criticalReady = true
    })

    const update = (now) => {
      if (!active) return
      const elapsed = now - startedAt
      const cappedProgress = Math.max(0, Math.min(99, Math.floor(elapsed / 20)))
      const nextProgress = criticalReady ? Math.min(100, cappedProgress) : Math.min(92, cappedProgress)

      setProgress(nextProgress)

      if (criticalReady && elapsed >= PRELOADER_DURATION) {
        setProgress(100)
        return
      }

      frame.current = requestAnimationFrame(update)
    }

    frame.current = requestAnimationFrame(update)

    return () => {
      active = false
      cancelAnimationFrame(frame.current)
    }
  }, [screen])

  useEffect(() => {
    if (screen !== 'launching') return undefined
    const timer = window.setTimeout(() => setScreen('home'), CAROUSEL_EXIT_DURATION)
    return () => window.clearTimeout(timer)
  }, [screen])

  useEffect(() => {
    if (screen !== 'home') return undefined
    const previousOverflow = document.body.style.overflow
    const previousOverflowX = document.body.style.overflowX
    // A pinned horizontal animation must never leave the document scrolled sideways.
    window.scrollTo({ left: 0, top: window.scrollY, behavior: 'instant' })
    document.body.style.overflow = 'auto'
    document.body.style.overflowX = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
      document.body.style.overflowX = previousOverflowX
    }
  }, [screen])

  useEffect(() => {
    if (screen !== 'home') return undefined

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateHeaderVisibility = (scrollPosition) => {
      const nextScroll = Math.max(0, Number(scrollPosition) || 0)
      const landingPage = document.querySelector('.home-hero')
      const pastLandingPage = landingPage
        ? landingPage.getBoundingClientRect().bottom <= 64
        : nextScroll > window.innerHeight * .65
      document.documentElement.classList.toggle('header-is-hidden', pastLandingPage)
    }
    const trackNativeScroll = () => updateHeaderVisibility(window.scrollY)
    const scrollToTarget = (event) => {
      const selector = event.detail?.selector
      const target = selector && document.querySelector(selector)
      if (!target) return

      if (smoothScroll.current) {
        smoothScroll.current.scrollTo(target, { offset: -12, duration: 1.1 })
      } else {
        target.scrollIntoView({ behavior: prefersReducedMotion.matches ? 'auto' : 'smooth', block: 'start' })
      }
    }

    window.addEventListener('portfolio:scroll-to', scrollToTarget)
    window.addEventListener('scroll', trackNativeScroll, { passive: true })
    updateHeaderVisibility(window.scrollY)

    if (!prefersReducedMotion.matches) {
      smoothScroll.current = new LocomotiveScroll({
        lenisOptions: {
          lerp: 0.13,
          smoothWheel: true,
          syncTouch: false,
        },
        scrollCallback: ({ scroll }) => updateHeaderVisibility(scroll),
      })
    }

    const setMenuScrollState = (event) => {
      if (event.detail?.open) smoothScroll.current?.stop?.()
      else smoothScroll.current?.start?.()
    }
    window.addEventListener('portfolio:menu-state', setMenuScrollState)

    return () => {
      window.removeEventListener('portfolio:scroll-to', scrollToTarget)
      window.removeEventListener('scroll', trackNativeScroll)
      window.removeEventListener('portfolio:menu-state', setMenuScrollState)
      smoothScroll.current?.destroy()
      smoothScroll.current = null
      document.documentElement.classList.remove('header-is-hidden')
    }
  }, [screen])

  if (screen === 'home') {
    return (
      <main className="home-page">
        <EditorialHeader />
        <section className="home-hero" id="top">
          <p className="eyebrow">MERN / MEAN / Creative Development</p>
          <h1>I build digital experiences with clarity and character.</h1>
          <p className="home-intro">A software developer creating responsive products, thoughtful interfaces, and reliable full-stack systems.</p>
        </section>
        <EducationSection />
        <PortfolioCardStack />
        <MacbookScrollDemo />
        <section className="aurora-wash" aria-label="Colour transition into projects">
          <KineticProjectsTransition />
        </section>
        <footer className="portfolio-footer">
          <div className="footer-meta">
            <span>Available for select projects</span>
            <a href="mailto:hello@saanvisharma.dev">Let&apos;s work together ↗</a>
            <span>India / Worldwide</span>
          </div>
          <div className="footer-wordmark" aria-label="Saanvi Sharma interactive wordmark">
            <VectorWordmark
              text="SAANVI SHARMA"
              background="#111110"
              textColor="#f7f5ef"
              shade="#8b8983"
              accent="#d6dc75a6"
              reach={260}
              speed={26}
              damping={68}
              handles={{ labels: false, size: 72, spread: 25 }}
              font={{ fontFamily: 'Arial, sans-serif', fontWeight: 800, fontSize: '128px', letterSpacing: '-0.06em' }}
              style={{ minWidth: 0, minHeight: 0, transform: 'scaleY(1.035)', transformOrigin: 'left bottom' }}
            />
          </div>
          <div className="footer-bottom"><span>© 2026 Saanvi Sharma</span><span>Move across the wordmark</span></div>
        </footer>
      </main>
    )
  }

  return (
    <main className={`loader-page ${displayedProgress < 100 ? 'is-preparing' : ''} ${screen === 'launching' ? 'is-launching' : ''}`}>
      <div className="identity-flip" aria-label="Saanvi Sharma, software developer, MEAN and MERN stack">
        <div className="identity-cube">
          <p className="identity-line identity-front"><span>Saanvi Sharma.</span><i>/</i><b>Software Developer</b><i>/</i><b>MERN &amp; MEAN Stack</b></p>
          <p className="identity-line identity-top">I build thoughtful digital experiences.</p>
        </div>
      </div>
      <section className="scene-stage" aria-label="Interactive portfolio gallery tunnel">
        <GalleryTunnel
          background="#ffffff"
          lineColor="#c8c8c8"
          lineOpacity={32}
          colors={TUNNEL_COLORS}
          images={TUNNEL_IMAGES}
          speed={screen === 'launching' ? 300 : displayedProgress < 100 ? 0 : 35}
          boost={screen === 'launching' ? 300 : displayedProgress < 100 ? 0 : 35}
          fade={95}
          label={false}
          style={{ width: '100%', height: '100%' }}
        />
      </section>
      <button className="start-button" type="button" disabled={displayedProgress < 100} onClick={() => setScreen('launching')}>
        {displayedProgress < 100 ? 'Preparing' : 'Press to Start'}
      </button>
      <div className="loading-readout" aria-live="polite">
        <p>
          <strong aria-label={`${displayedProgress}%`}>
            <span className="counter-stack">
              <span className="loading-title">Loading Portforlio</span>
              <span className="count-digits" aria-hidden="true">{String(displayedProgress).padStart(3, '0')}</span>
            </span>
            <em>%</em>
          </strong>
        </p>
      </div>
      <p className="drag-hint">Move to interact</p>
    </main>
  )
}

export default App
