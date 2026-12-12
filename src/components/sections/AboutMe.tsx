'use client';

import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import ScrollWordReveal from '@/components/ui/ScrollWordReveal';
import AnimatedHeading from '@/components/ui/AnimateHeading';
import Image from 'next/image';
import FramerHistoryTimeline from '@/components/sections/FramerHistoryTimeline';
import { site } from '@/lib/site';

const CREDENTIALS = [
  {
    year: '2025–26',
    title: 'Full Stack Developer',
    organization: 'Balitech, Islamabad',
    stat: '6+ live web and mobile products - from VoIP sites to HRMS and Flutter internal tools.',
    type: 'Industry',
  },
  {
    year: '2024–25',
    title: 'Flutter Developer Intern',
    organization: 'Rapidevsol, Rawalpindi',
    stat: '5+ cross-platform apps with BLoC/Provider, REST APIs, and Firebase.',
    type: 'Industry',
  },
  {
    year: '2025',
    title: 'Full Stack Web Development',
    organization: 'NAVTTC (Government-Certified)',
    stat: 'HTML, CSS, JavaScript, Node.js, and React.js - intensive three-month program.',
    type: 'Certification',
  },
  {
    year: '2023–26',
    title: 'BS Computer Science',
    organization: 'Iqra University, Islamabad',
    stat: 'BS Computer Science, final semester.',
    type: 'Education',
  },
];

const About = () => {
  const headingWords = [
    { t: "Who's" },
    { t: 'behind', serif: true },
    { t: 'the' },
    { t: 'code' },
  ];
  const descriptionText =
    '1+ year in production software - owning design, build, databases, and deployment for live web and Flutter products in Islamabad.';
  const aboutMeText = `Hello, I am Zain Saeed. I work as a full-stack developer at Balitech, where I own the full lifecycle for client and internal products: requirements, UI, frontend and backend, data layer, and deployment to production VMs. In one tenure I have shipped six or more live systems - a VoIP site that still drives business, e-commerce and real-estate platforms, a quiz app for agents, company-wide HRMS, and a Flutter petty-cash tool with four role-based admin panels and real-time approval notifications.\n\nThat build-on-build rhythm started at Rapidevsol, where I spent six months as a Flutter intern delivering five-plus cross-platform apps with BLoC and Provider, Firebase, and REST APIs - prototyping in Figma before writing Dart.\n\nI am also a final-semester BS Computer Science student at Iqra University; the degree runs alongside the work, not the other way around. If you need someone who has already shipped under real deadlines - not just coursework - I would like to hear what you are building.`;

  const sectionRef = useRef<HTMLDivElement>(null);
  const tableRef = useRef<HTMLDivElement>(null);

  const timelineMilestones = CREDENTIALS.map((item) => ({
    year: item.year,
    tag: item.type,
    title: item.title,
    description: [item.organization, item.stat].filter(Boolean).join(' - '),
  }));

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        '.about-image-wrapper',
        { x: -60, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'power3.out',
          force3D: true,
          scrollTrigger: {
            trigger: '.about-image-wrapper',
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        },
      );

      const experienceWords = gsap.utils.toArray<HTMLElement>('.experience-word > span');
      if (experienceWords.length) {
        gsap.fromTo(
          experienceWords,
          { yPercent: 120, rotate: 3 },
          {
            yPercent: 0,
            rotate: 0,
            duration: 1,
            stagger: 0.12,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: tableRef.current,
              start: 'top 82%',
              once: true,
            },
          },
        );
      }

      });
      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <div className="bg-cream">
      <section
        ref={sectionRef}
        id="about"
        className="min-h-screen bg-ink text-light pt-24 pb-20 md:pt-32 md:pb-28 rounded-t-4xl"
      >
        <div className="site-section">
          <div className="mb-10 md:mb-20">
            <AnimatedHeading
              words={headingWords}
              className="text-[clamp(2.5rem,7vw,6.5rem)] mb-4"
            />
            <ScrollWordReveal
              text={descriptionText}
              offset={['start 0.95', 'end 0.7']}
              className="text-base sm:text-lg md:text-xl text-gray-soft font-sans leading-relaxed"
            />
          </div>

          <div className="grid grid-cols-12 gap-6 md:gap-8 pb-16 md:pb-24 items-center">
            <div className="col-span-12 md:col-span-5 lg:col-span-5 flex items-center justify-center">
              <div className="about-image-wrapper relative group w-full max-w-[350px] md:max-w-[380px] aspect-[4/5] md:aspect-auto md:h-[480px] bg-elevated-dark rounded-2xl overflow-hidden border border-border-subtler shadow-2xl">
                <Image
                  src="/pfp.jpeg"
                  alt={`Portrait of ${site.name}`}
                  fill
                  priority
                  sizes="(max-width: 768px) 350px, 380px"
                  className="object-cover object-[center_20%]"
                />
              </div>
            </div>

            <div className="col-span-12 md:col-span-7 lg:col-span-6 md:col-start-6 lg:col-start-7 flex flex-col justify-center space-y-8">
              <div className="space-y-6">
                {aboutMeText.split('\n\n').map((p, i) => (
                  <ScrollWordReveal
                    key={i}
                    text={p}
                    offset={['start 0.92', 'end 0.65']}
                    className="text-base sm:text-lg md:text-lg leading-relaxed font-sans"
                  />
                ))}
              </div>
            </div>
          </div>

          <div ref={tableRef} className="pt-12 md:pt-20 border-t border-white/10">
            <div className="history-timeline-shell grid grid-cols-1 items-start gap-10 md:grid-cols-12 md:gap-x-8 lg:gap-x-16">
              <aside className="history-timeline-aside md:col-span-4 lg:col-span-4 md:sticky md:top-28 md:self-start">
                <div className="mb-6 text-center md:mb-0 md:text-left">
                  <h3 className="font-display text-[clamp(2.5rem,7vw,6.5rem)] font-semibold tracking-[-0.045em] leading-[0.95] text-light">
                    <span className="experience-word inline-block overflow-hidden align-top">
                      <span className="block">The</span>
                    </span>{' '}
                    <span className="experience-word inline-block overflow-hidden align-top">
                      <span className="serif-accent block normal-case tracking-[-0.05em] text-accent">path</span>
                    </span>{' '}
                    <span className="experience-word inline-block overflow-hidden align-top">
                      <span className="block">so far.</span>
                    </span>
                  </h3>
                </div>
                <p className="hidden font-mono text-[11px] uppercase tracking-[0.14em] text-gray-soft md:block">
                  2023 — Today
                </p>
              </aside>

              <div className="min-w-0 md:col-span-8 lg:col-span-8">
                <FramerHistoryTimeline milestones={timelineMilestones} range="2023 — Today" />
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default About;
