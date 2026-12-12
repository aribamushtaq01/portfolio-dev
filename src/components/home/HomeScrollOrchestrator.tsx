'use client';

import { gsap, ScrollTrigger } from '@/lib/gsap';
import React, { useEffect, useRef } from 'react';
import { scrollToSection } from '@/lib/navigation';

interface HomeScrollOrchestratorProps {
  banner: React.ReactNode;
  about: React.ReactNode;
  children: React.ReactNode;
}

export default function HomeScrollOrchestrator({
  banner,
  about,
  children,
}: HomeScrollOrchestratorProps) {
  const homeRef = useRef<HTMLDivElement>(null);
  const homeAnimRef = useRef<HTMLDivElement>(null);
  const reuniteRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const home = homeRef.current;
    const homeAnim = homeAnimRef.current;
    const reunite = reuniteRef.current;
    if (!home || !homeAnim || !reunite) return;

    const ctx = gsap.context(() => {
      gsap.set(reunite, {
        zIndex: 2,
      });
      gsap.set(home, { zIndex: 1 });
      gsap.set(homeAnim, {
        y: 0,
        opacity: 1,
        scale: 1,
        transformOrigin: '50% 50%',
      });
      home.style.pointerEvents = 'auto';

      let covered: boolean | null = null;
      const setCovered = (next: boolean) => {
        if (covered === next) return;
        covered = next;
        home.style.pointerEvents = next ? 'none' : 'auto';
        window.dispatchEvent(new CustomEvent(next ? 'pause-ambient-geometry' : 'resume-ambient-geometry'));
      };
      const updatePointerEvents = (self: ScrollTrigger) => setCovered(self.progress >= 0.85);

      gsap
        .timeline({
          scrollTrigger: {
            trigger: reunite,
            start: 'top bottom',
            end: 'top top',
            scrub: 1.8,
            invalidateOnRefresh: true,
            onUpdate: updatePointerEvents,
            onLeave: () => setCovered(true),
            onEnterBack: () => setCovered(false),
            onRefresh: updatePointerEvents,
          },
        })
        .to(homeAnim, {
          opacity: 0,
          y: 48,
          scale: 0.96,
          ease: 'none',
        });

      requestAnimationFrame(() => ScrollTrigger.refresh());
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname);
    }

    try {
      const target = sessionStorage.getItem('nav_target_section');
      if (target) {
        sessionStorage.removeItem('nav_target_section');
        const timer = setTimeout(() => {
          scrollToSection(target);
        }, 350);
        return () => clearTimeout(timer);
      }
    } catch {}
  }, []);

  return (
    <div className="relative">
      <div ref={homeRef} className="sticky top-0 left-0 w-full min-h-[100dvh] md:h-screen">
        <div ref={homeAnimRef} className="w-full min-h-[100dvh] md:min-h-screen">
          {banner}
        </div>
      </div>
      <div id="about-section-wrapper" className="relative bg-surface-base">
        <div ref={reuniteRef} className="relative z-10 bg-ink min-h-screen">
          {about}
        </div>
      </div>
      {children}
    </div>
  );
}
