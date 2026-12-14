import React, { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MacbookScroll } from "./components/ui/macbook-scroll";

gsap.registerPlugin(ScrollTrigger);

type CursorProps = { color: string; label: string; className?: string };

const WORK_EXPERIENCES = [
  {
    role: "Full-Stack Developer Intern",
    period: "February 2026 — August 2026",
    company: "CES Tech",
    location: "Noida, India",
    summary: "Contributed to a CRM platform that streamlined customer records, sales activity, and follow-up workflows.",
    highlights: [
      "Built customer, lead, and deal-management screens with searchable lists and guided data-entry flows.",
      "Implemented CRM dashboards that surfaced pipeline activity, follow-up status, and account insights.",
      "Connected Angular forms to REST APIs for customer profiles, notes, tasks, and interaction history.",
      "Improved data quality with validation rules, role-aware actions, and reusable CRUD components.",
    ],
  },
  {
    role: "Software Developer",
    period: "August 2026 — Present",
    company: "CES Tech",
    location: "Noida, India",
    summary: "Developing ERP software that connects operational workflows across people, projects, approvals, and reporting.",
    highlights: [
      "Built ERP modules for attendance, leave, projects, task tracking, and approval workflows.",
      "Designed REST APIs and PostgreSQL data models for reliable, connected operational records.",
      "Created role-based dashboards, filters, and reporting views for administrators and teams.",
      "Integrated reusable Angular components with robust loading, validation, and error-handling states.",
    ],
  },
];

function CollaboratorCursor({ color, label, className = "" }: CursorProps) {
  return (
    <span className={`figma-cursor ${className}`}>
      <svg viewBox="0 0 18 23" aria-hidden="true"><path d="M2 2 16 11.5l-6 1.4-2.8 7.2L2 2Z" fill={color} stroke="#fff" strokeWidth="1.25" strokeLinejoin="round" /></svg>
      <span style={{ backgroundColor: color }}>{label}</span>
    </span>
  );
}

function LiveEditedWord() {
  const root = useRef<HTMLSpanElement>(null);
  const word = useRef<HTMLSpanElement>(null);
  const selection = useRef<HTMLSpanElement>(null);
  const palette = useRef<HTMLSpanElement>(null);
  const formatBar = useRef<HTMLSpanElement>(null);
  const annotation = useRef<SVGSVGElement>(null);
  const annotationPath = useRef<SVGPathElement>(null);
  const designCursor = useRef<HTMLSpanElement>(null);
  const devCursor = useRef<HTMLSpanElement>(null);
  const brandCursor = useRef<HTMLSpanElement>(null);
  const collaborators = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const nodes = [selection, palette, formatBar, annotation, designCursor, devCursor, brandCursor, collaborators]
      .map((item) => item.current)
      .filter(Boolean) as HTMLElement[];
    const cursorNodes = [designCursor, devCursor, brandCursor, collaborators]
      .map((item) => item.current)
      .filter(Boolean) as HTMLElement[];
    const wordNode = word.current;
    const rootNode = root.current;
    const path = annotationPath.current;
    if (!wordNode || !rootNode || !path) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const clear = () => {
      gsap.set(nodes, { autoAlpha: 0 });
      gsap.set(cursorNodes, { x: 0, y: 0, rotate: 0 });
      gsap.set(selection.current, { backgroundColor: "transparent", borderColor: "transparent" });
      gsap.set(wordNode, { color: "#171717", backgroundColor: "transparent", paddingLeft: 0, paddingRight: 0, fontWeight: 500 });
      gsap.set(path, { strokeDashoffset: 420 });
    };

    const setWord = (text: string, color = "#171717") => {
      const oldWidth = rootNode.getBoundingClientRect().width;
      rootNode.style.width = `${oldWidth}px`;
      wordNode.textContent = text;
      const nextWidth = wordNode.getBoundingClientRect().width;
      gsap.to(rootNode, { width: nextWidth, duration: 0.32, ease: "power2.out", onComplete: () => rootNode.style.removeProperty("width") });
      gsap.set(wordNode, { color, backgroundColor: "transparent", paddingLeft: 0, paddingRight: 0, fontWeight: 500, opacity: 0, y: 4 });
      gsap.to(wordNode, { opacity: 1, y: 0, duration: 0.26, ease: "power2.out" });
    };

    const sync = () => {
      // The absolute overlays use the wrapper's measured text box and therefore resize with every word and viewport change.
      const bounds = wordNode.getBoundingClientRect();
      rootNode.style.setProperty("--edited-word-width", `${bounds.width}px`);
      rootNode.style.setProperty("--edited-word-height", `${bounds.height}px`);
    };

    const observer = new ResizeObserver(sync);
    observer.observe(rootNode);
    document.fonts?.ready.then(sync);
    sync();
    clear();
    setWord("design.");

    if (reducedMotion.matches) return () => observer.disconnect();

    const timeline = gsap.timeline({ repeat: -1, repeatDelay: 0.12 });
    timeline
      .addLabel("design")
      .call(() => { clear(); setWord("design."); sync(); })
      .to(designCursor.current, { autoAlpha: 1, x: 16, y: -21, duration: 0.52, ease: "power2.out" }, "+=0.28")
      .to(selection.current, { autoAlpha: 1, duration: 0.14 }, "+=0.05")
      .to(wordNode, { color: "#fff", backgroundColor: "#171717", paddingLeft: 3, paddingRight: 3, duration: 0.2, ease: "power1.out" })
      .to(palette.current, { autoAlpha: 1, y: 0, scale: 1, duration: 0.2, ease: "back.out(2)" }, "<")
      .to(designCursor.current, { x: 43, y: 19, duration: 0.48, ease: "power1.inOut" }, "+=0.38")
      .to(palette.current, { scale: 0.93, duration: 0.08, yoyo: true, repeat: 1 }, "<+=0.24")
      .to([palette.current, selection.current, designCursor.current], { autoAlpha: 0, duration: 0.2 }, "+=0.45")
      .to(wordNode, { color: "#171717", backgroundColor: "transparent", paddingLeft: 0, paddingRight: 0, duration: 0.18 })
      .addLabel("development")
      .call(() => { clear(); setWord("UI."); sync(); })
      .to(devCursor.current, { autoAlpha: 1, x: -12, y: -17, duration: 0.34, ease: "power2.out" }, "+=0.2")
      .to(selection.current, { autoAlpha: 1, backgroundColor: "rgba(196,181,253,.55)", duration: 0.26, ease: "power1.out" })
      .to(wordNode, { color: "#6d28d9", fontWeight: 750, duration: 0.25 }, "<+=0.05")
      .to(formatBar.current, { autoAlpha: 1, y: 0, scale: 1, duration: 0.2, ease: "back.out(2)" }, "<+=0.08")
      .to(devCursor.current, { x: 33, y: 17, duration: 0.42, ease: "power1.inOut" }, "+=0.4")
      .to(formatBar.current, { scale: 0.95, duration: 0.08, yoyo: true, repeat: 1 }, "<+=0.15")
      .to([formatBar.current, selection.current, devCursor.current], { autoAlpha: 0, duration: 0.2 }, "+=0.42")
      .to(wordNode, { color: "#171717", fontWeight: 500, duration: 0.16 })
      .addLabel("branding")
      .call(() => { clear(); setWord("tech."); sync(); })
      .to(brandCursor.current, { autoAlpha: 1, x: -4, y: -28, duration: 0.4, ease: "power2.out" }, "+=0.18")
      .to(annotation.current, { autoAlpha: 1, duration: 0.05 })
      .to(path, { strokeDashoffset: 0, duration: 0.72, ease: "power1.inOut" }, "<")
      .to(brandCursor.current, { x: 40, y: 5, duration: 0.7, ease: "power1.inOut" }, "<")
      .to([annotation.current, brandCursor.current], { autoAlpha: 0, duration: 0.24 }, "+=0.38")
      .addLabel("collaboration")
      .call(() => { clear(); setWord("design.", "#f97316"); sync(); })
      .to(collaborators.current, { autoAlpha: 1, duration: 0.12 }, "+=0.18")
      .to(".figma-cursor--one", { x: -18, y: -24, duration: 0.4, ease: "power2.out" })
      .to(".figma-cursor--two", { x: 38, y: -12, duration: 0.43, ease: "power2.out" }, "<")
      .to(".figma-cursor--three", { x: 11, y: 28, duration: 0.45, ease: "power2.out" }, "<")
      .to(".figma-cursor--one", { x: -13, y: -28, duration: 0.32, yoyo: true, repeat: 1, ease: "sine.inOut" }, "+=0.25")
      .to(".figma-cursor--two", { x: 42, y: -8, duration: 0.36, yoyo: true, repeat: 1, ease: "sine.inOut" }, "<")
      .to(".figma-cursor--three", { x: 7, y: 24, duration: 0.4, yoyo: true, repeat: 1, ease: "sine.inOut" }, "<")
      .to(collaborators.current, { autoAlpha: 0, duration: 0.24 }, "+=0.28")
      .to(wordNode, { color: "#171717", duration: 0.18 });

    return () => {
      timeline.kill();
      observer.disconnect();
    };
  }, []);

  return (
    <span className="live-word" ref={root}>
      <span className="live-word__text" ref={word}>design.</span>
      <span className="live-word__selection" ref={selection}><i /><i /><i /><i /></span>
      <span className="live-word__palette" ref={palette}><b>Color styles</b><i /><i /><i /><i /></span>
      <span className="live-word__format" ref={formatBar}><b>B</b><em>I</em><span>≡</span><span>☰</span><small /> <i /></span>
      <svg className="live-word__annotation" ref={annotation} viewBox="0 0 120 46" preserveAspectRatio="none"><path ref={annotationPath} d="M8,24 C7,5 102,2 112,15 C124,32 100,42 59,41 C20,42 1,38 8,24 Z" /></svg>
      <span ref={designCursor} className="live-word__cursor-anchor"><CollaboratorCursor color="#181818" label="Saanvi" /></span>
      <span ref={devCursor} className="live-word__cursor-anchor"><CollaboratorCursor color="#7c3aed" label="Saanvi" /></span>
      <span ref={brandCursor} className="live-word__cursor-anchor"><CollaboratorCursor color="#f59e0b" label="Saanvi" /></span>
      <span ref={collaborators} className="live-word__collaborators"><CollaboratorCursor color="#8b5cf6" label="Aarav" className="figma-cursor--one" /><CollaboratorCursor color="#ec4899" label="Maya" className="figma-cursor--two" /><CollaboratorCursor color="#f59e0b" label="Ria" className="figma-cursor--three" /></span>
    </span>
  );
}

export default function MacbookScrollDemo() {
  const [activeExperience, setActiveExperience] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const navigationRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const numberRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const magneticMovers = useRef<Record<number, { x: ReturnType<typeof gsap.quickTo>; y: ReturnType<typeof gsap.quickTo> }>>({});
  const experience = WORK_EXPERIENCES[activeExperience];

  const animateIndexHover = (index: number, expanded: boolean) => {
    const number = numberRefs.current[index];
    if (!number) return;
    const isActive = activeExperience === index;
    gsap.killTweensOf(number);
    gsap.to(number, { color: expanded ? "#f36d21" : isActive ? "#111110" : "#969aa1", duration: .35, ease: "power3.out", overwrite: "auto" });
  };

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const navigation = navigationRef.current;
    if (!stage || !navigation) return undefined;

    const context = gsap.context(() => {
      numberRefs.current.forEach((number, index) => {
        if (!number) return;
        magneticMovers.current[index] = {
          x: gsap.quickTo(number, "x", { duration: .4, ease: "power3.out" }),
          y: gsap.quickTo(number, "y", { duration: .4, ease: "power3.out" }),
        };
      });
      gsap.set(navigation, { autoAlpha: 0, x: -10 });
      gsap.to(navigation, {
        autoAlpha: 1,
        x: 0,
        duration: .4,
        ease: "power3.out",
        scrollTrigger: { trigger: stage, start: "top 75%", end: "bottom 25%", toggleActions: "play reverse play reverse" },
      });
      ScrollTrigger.create({
        trigger: stage,
        start: "top center",
        end: "bottom center",
        onUpdate: (self) => setActiveExperience(self.progress < .5 ? 0 : 1),
        onLeaveBack: () => setActiveExperience(0),
      });
    }, stage);
    return () => {
      magneticMovers.current = {};
      context.revert();
    };
  }, []);

  useLayoutEffect(() => {
    const timeline = gsap.timeline({ defaults: { ease: "power3.out", overwrite: "auto" } });
    numberRefs.current.forEach((number, index) => {
      if (!number) return;
      timeline.to(number, { scale: activeExperience === index ? 1 : 20 / 42, color: activeExperience === index ? "#111110" : "#969aa1", opacity: activeExperience === index ? 1 : .78, duration: .45 }, 0);
    });
    if (copyRef.current) {
      gsap.set(copyRef.current, { clearProps: "clipPath" });
      timeline.fromTo(copyRef.current, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: .65 }, 0);
    }
    return () => timeline.kill();
  }, [activeExperience]);

  const moveMagnet = (index: number, event: React.PointerEvent<HTMLButtonElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = Math.max(-8, Math.min(8, (event.clientX - (bounds.left + bounds.width / 2)) * .16));
    const y = Math.max(-8, Math.min(8, (event.clientY - (bounds.top + bounds.height / 2)) * .22));
    magneticMovers.current[index]?.x(x);
    magneticMovers.current[index]?.y(y);
  };

  const resetMagnet = (index: number) => {
    magneticMovers.current[index]?.x(0);
    magneticMovers.current[index]?.y(0);
  };

  const selectExperience = (index: number) => {
    setActiveExperience(index);
  };

  return (
    <div className="w-full overflow-hidden bg-white" id="work-experience">
      <header className="mx-auto w-full max-w-6xl px-4 pt-14 text-center text-neutral-800 sm:px-10 sm:pt-20">
        <p className="work-experience__index">Work Experience / 03</p>
        <h2 className="font-sans text-[clamp(2.1rem,10.5vw,4.5rem)] font-medium leading-[0.94] tracking-[-0.07em] sm:leading-[0.92] sm:tracking-[-0.075em]">
          <span className="block sm:whitespace-nowrap"><span className="text-neutral-300">From coffee-fueled</span>{" "}<span className="text-neutral-900">commits to</span></span>
          <span className="block sm:whitespace-nowrap"><span className="text-neutral-900">real-world</span>{" "}<LiveEditedWord /></span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-neutral-500 sm:mt-7 sm:text-lg">Building thoughtful products alongside curious people, clear ideas, and the occasional well-timed coffee.</p>
      </header>
      <div className="work-experience__stage" ref={stageRef}>
        <nav className="work-experience__dots" ref={navigationRef} aria-label="Work experience timeline">
          {WORK_EXPERIENCES.map((item, index) => <button key={item.role} type="button" className={activeExperience === index ? "is-active" : ""} onClick={() => selectExperience(index)} onPointerEnter={() => animateIndexHover(index, true)} onPointerMove={(event) => moveMagnet(index, event)} onPointerLeave={() => { resetMagnet(index); animateIndexHover(index, false); }} onFocus={() => animateIndexHover(index, true)} onBlur={() => animateIndexHover(index, false)} aria-current={activeExperience === index ? "true" : undefined} aria-label={`Show ${item.role}, ${item.period}`}><span className="work-experience__number" ref={(node) => { numberRefs.current[index] = node; }} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span></button>)}
        </nav>
        <MacbookScroll src="/macbook-dashboard.png" showGradient={false} experienceOverlay={<ExperienceCopy experience={experience} copyRef={copyRef} />} />
      </div>
    </div>
  );
}

function ExperienceCopy({ experience, copyRef }: { experience: (typeof WORK_EXPERIENCES)[number]; copyRef: React.RefObject<HTMLDivElement | null> }) {
  return <div className="work-experience__copy" ref={copyRef} key={experience.role}>
    <div className="work-experience__identity"><p>{experience.company}</p><span>{experience.location}</span><h3>{experience.role}</h3></div>
    <div className="work-experience__details"><p className="work-experience__period">{experience.period}</p><p>{experience.summary}</p><ul>{experience.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul></div>
  </div>;
}
