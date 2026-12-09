import { useRef } from 'react';
import { gsap, useGSAP } from './components/struq/kit/gsap';
import { ScrubLine } from './components/struq/kit/motion/ScrubLine';
import { feel } from './components/struq/kit/feel';
import useSmoothScroll from './hooks/useSmoothScroll';

import { projects } from './projects';

const artwork = import.meta.env.BASE_URL + 'images/fivefolds.webp';

function ProjectPrint({ project }) {
  return (
    <div className={`project-print print-${project.id}`} aria-hidden="true">
      <span className="print-sheet" />
      <span className="print-title">{project.name}</span>
      <div className="print-channels">
        {project.channels.map((channel) => <span key={channel}>{channel}</span>)}
      </div>
    </div>
  );
}

export default function App() {
  const page = useRef(null);
  const menu = useRef(null);
  useSmoothScroll();

  useGSAP(() => {
    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const timing = feel(page.current);
      if (!window.location.hash) {
        gsap.timeline({ defaults: { ease: timing.ease.enter } })
          .from('.cover-leaf', {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: timing.dur('curtain', window.innerWidth) * 0.68,
            stagger: timing.stagger.line,
            ease: timing.ease.swap,
          }, 0)
          .from('.cover-ink', { scale: 0.96, rotate: -3, duration: timing.duration.settle }, 0)
          .from('.cover-copy', { y: 30, duration: timing.duration.enter }, 0.12);
      }

      gsap.to('.cover-ink', {
        yPercent: 7,
        ease: timing.ease.scrub,
        scrollTrigger: {
          trigger: '.cover',
          start: 'top top',
          end: 'bottom top',
          scrub: timing.scrub.flow,
        },
      });

      for (const print of page.current.querySelectorAll('.project-print')) {
        gsap.fromTo(print.querySelector('.print-sheet'), {
          scaleX: 0.36,
          rotateY: -34,
        }, {
          scaleX: 1,
          rotateY: 0,
          ease: timing.ease.scrub,
          scrollTrigger: {
            trigger: print,
            start: 'top 96%',
            end: 'center 55%',
            scrub: timing.scrub.flow,
          },
        });
      }

    });

    return () => motion.revert();
  }, { scope: page });

  function jump(event) {
    const section = document.querySelector(event.currentTarget.hash);
    if (!section) return;
    menu.current.close();
    section.focus({ preventScroll: true });
  }

  return (
    <div ref={page}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <nav className="shell nav-shell" aria-label="Primary navigation">
          <a className="brand-home" href="#intro" aria-label="FiveFolds home">
            <span className="fold-symbol" aria-hidden="true"><i /><i /></span>
          </a>
          <div className="desktop-nav">
            <a href="#projects">Projects</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>
          <button className="menu-toggle" type="button" aria-haspopup="dialog" onClick={() => menu.current.showModal()}>
            Menu <span aria-hidden="true">+</span>
          </button>
        </nav>
      </header>
      <dialog className="menu-curtain" ref={menu} aria-label="Menu" data-lenis-prevent>
        <div className="shell menu-sheet">
          <form method="dialog"><button type="submit" autoFocus>Close <span aria-hidden="true">×</span></button></form>
          <nav aria-label="Mobile navigation">
            <a href="#projects" onClick={jump}>Projects</a>
            <a href="#about" onClick={jump}>About</a>
            <a href="#contact" onClick={jump}>Contact</a>
          </nav>
        </div>
      </dialog>

      <main id="main-content" tabIndex={-1}>
        <section className="cover" id="intro" aria-labelledby="hero-title" data-scene="Folded Cover" data-energy="2" data-bar-tone="ground">
          <div className="shell cover-layout">
            <div className="cover-copy">
              <h1 id="hero-title">FiveFolds<span>.</span></h1>
              <p>Small team, sharp tools.<br />We build software we actually run.</p>
              <a className="text-link" href="#projects">Explore projects</a>
            </div>
            <div className="cover-art" aria-hidden="true">
              <img className="cover-ink" src={artwork} width="1500" height="1500" alt="" fetchPriority="high" />
              <span className="cover-leaf" />
              <span className="cover-leaf" />
            </div>
          </div>
        </section>

        <section className="work-index" id="projects" tabIndex={-1} aria-labelledby="work-title" data-scene="WorkIndex" data-bar-tone="ground">
          <div className="shell index-layout">
            <h2 id="work-title">Things we keep <em>close.</em></h2>
            <ul>
              {projects.map((project) => (
                <li key={project.id}><a href={`#${project.id}`}>{project.name}</a></li>
              ))}
            </ul>
          </div>
        </section>

        <div className="project-spread scene-inverse" data-scene="Project Spread" data-energy="2" data-bar-tone="inverse">
          {projects.map((project) => (
            <article className="shell project" key={project.id} id={project.id} aria-labelledby={`${project.id}-title`}>
              <ProjectPrint project={project} />
              <div className="project-copy">
                <h3 id={`${project.id}-title`}>{project.name}</h3>
                <p>{project.description}</p>
                <p className="project-stack">{project.stack}</p>
                {project.repository && (
                  <a className="text-link" href={project.repository}>View repository<span className="sr-only"> for {project.name}</span></a>
                )}
              </div>
            </article>
          ))}
        </div>

        <section className="about" id="about" tabIndex={-1} aria-labelledby="about-title" data-scene="About" data-bar-tone="ground">
          <div className="shell">
            <ScrubLine className="about-rule" end="top 55%" />
            <div className="about-layout">
              <h2 id="about-title">Built for our own corners of the internet.</h2>
              <p>We’re <strong>makeify</strong> and <a href="https://yuk1n0w.dev/">yuk1n0w</a>, two developers who work remotely together. We build developer tools and self-hosted software, and everything we ship is something we run ourselves.</p>
            </div>
          </div>
        </section>

        <section className="contact" id="contact" tabIndex={-1} aria-labelledby="contact-title" data-scene="Close" data-bar-tone="ground">
          <div className="shell contact-layout">
            <h2 id="contact-title">Have a useful corner to build?</h2>
            <a className="contact-link" href="mailto:dev@fivefolds.net">dev@fivefolds.net</a>
          </div>
        </section>
      </main>

      <footer className="shell site-footer" data-scene="Footer" data-bar-tone="ground">
        <span>© 2026 FiveFolds</span>
        <span>Made with Struq</span>
      </footer>
    </div>
  );
}
