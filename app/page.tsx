'use client'
// app/layout.tsx
import type { Metadata } from "next";


import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import {
  Play,
  X,
  ArrowUpRight,
  Mail,
  Phone,
  Maximize2,
  Eye,
  Clock,
  MoveHorizontal,
  MessageCircle
} from 'lucide-react';
import Image from 'next/image';
const Instagram = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);


type ColorGrade = {
  id: number;
  title: string;
  camera: string;
  lut: string;
  image: string;
  gradeFilter: string;
};
// ============================================================================
// DATA & CONTENT FOR AJAY
// ============================================================================

// Replace with '/ajay-cutout.png' if hosting locally in Next.js /public
const AJAY_CUTOUT_IMG = 'watermarked_img_4877903421730243112.png';

type EditProject = {
  id: number;
  title: string;
  category: string;
  duration: string;
  software: string;
  client: string;
  year: string;
  fps: string;
  thumbnail: string;
  videoUrl?: string;
  description: string;
};

const EDIT_PROJECTS: EditProject[] = [
  {
    id: 1,
    title: 'SANSKRITI & MANTOSH — OUR WEDDING STORY',
    category: 'Wedding Trailer',
    duration: '03:45',
    software: 'Premiere Pro + DaVinci',
    client: 'TWM Production',
    year: '2026',
    fps: '24 FPS • Cinematic',
    thumbnail: '/projects/sanskriti&mantosh.PNG',
    videoUrl: 'https://drive.google.com/file/d/1RCUIwYbo95-aa1RuoxQhDkioif7273N5/preview',
    description:
      'Cinematic wedding story edited for TWM Production—blending emotional narrative pacing, rich warm skin tones, and seamless sound design.'
  },
  // ... keep your existing projects (id: 2, 3, 4, 5, 6) here
];

const COLOR_GRADES = [
  {
    id: 1,
    title: 'KODAK 2383 PRINT EMULATION',
    camera: 'Sony FX3 • S-Log3',
    lut: 'Custom Node Tree + Halation',
    image:
      'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=1200&q=80',
    gradeFilter: 'contrast(1.32) saturate(1.45) brightness(0.95) sepia(0.14) hue-rotate(-6deg)'
  },
  {
    id: 2,
    title: 'NIGHT NEON — CYBER CONTRAST',
    camera: 'RED Komodo 6K • R3D RAW',
    lut: 'Teal & Crimson Split-Tone',
    image:
      'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1200&q=80',
    gradeFilter: 'contrast(1.38) saturate(1.6) brightness(0.92) hue-rotate(8deg)'
  },
  {
    id: 3,
    title: 'MOODY COMMERCIAL — DEEP SHADOWS',
    camera: 'Blackmagic 6K Pro • BRAW',
    lut: 'Bleach Bypass + Skin Qualifier',
    image:
      'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80',
    gradeFilter: 'contrast(1.4) saturate(1.25) brightness(0.9) sepia(0.18)'
  },
  {
    id: 4,
    title: 'GOLDEN HOUR — WARM ANAMORPHIC',
    camera: 'Sony A7S III • S-Log3',
    lut: 'Amber Highlight Roll-Off',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    gradeFilter: 'contrast(1.28) saturate(1.5) brightness(1.02) sepia(0.22) hue-rotate(-10deg)'
  }
];

const THUMBNAILS = [
  {
    id: 1,
    title: 'HOW I COLOR GRADE IN DAVINCI RESOLVE',
    views: '420K VIEWS',
    ctr: '14.2% CTR',
    tag: 'TUTORIAL',
    image:
      'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 2,
    title: 'INSIDE A DREAM FILMMAKING SETUP',
    views: '890K VIEWS',
    ctr: '16.8% CTR',
    tag: 'GEAR BREAKDOWN',
    image:
      'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 3,
    title: '24 HOURS EDITING A VIRAL DOCUMENTARY',
    views: '1.2M VIEWS',
    ctr: '15.4% CTR',
    tag: 'CHALLENGE',
    image:
      'https://images.unsplash.com/photo-1535016120720-40c646be5580?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 4,
    title: 'WHY YOUR REELS LOOK AMATEUR (FIX THIS)',
    views: '310K VIEWS',
    ctr: '13.9% CTR',
    tag: 'RETENTION',
    image:
      'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 5,
    title: 'SOUND DESIGN SECRETS NOBODY TELLS YOU',
    views: '540K VIEWS',
    ctr: '14.7% CTR',
    tag: 'AUDIO FX',
    image:
      'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 6,
    title: 'CINEMATIC TRANSITIONS PACK BREAKDOWN',
    views: '675K VIEWS',
    ctr: '15.1% CTR',
    tag: 'VFX / WORKFLOW',
    image:
      'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=900&q=80'
  }
];

const POLAROIDS = [
  {
    id: 1,
    image: '/stu/timeline.webp',
    quote: '"Pacing is invisible until it makes your heart race."',
    author: '— 03:14 AM Multi-Track Cut',
    tilt: '-rotate-2 sm:-rotate-3'
  },
  {
    id: 2,
    image: '/stu/desk.jpeg',
    quote: '"You can\'t compete with someone who is having fun."',
    author: '— Editing Suite • Premiere & AE',
    tilt: 'rotate-1 sm:rotate-2'
  },
  {
    id: 3,
    image: '/stu/nodes.png',
    quote: '"Color isn\'t a filter—it\'s how the story feels."',
    author: '— DaVinci Resolve Node Tree',
    tilt: '-rotate-1 sm:-rotate-2'
  }
];

// ============================================================================
// REUSABLE TACTILE BRUTALIST COMPONENTS
// ============================================================================

const TornPaperDivider = ({ topColor = '#F2F2F2', bottomColor = '#0D0D0D', flip = false }) => (
  <div
    className="relative w-full overflow-hidden leading-none select-none pointer-events-none"
    style={{ backgroundColor: topColor, transform: flip ? 'scaleX(-1)' : 'none' }}
  >
    <svg
      viewBox="0 0 1440 72"
      preserveAspectRatio="none"
      className="block w-full h-10 sm:h-14 md:h-16"
    >
      <path
        d="M0,28 L42,22 L78,36 L124,18 L168,31 L215,14 L264,34 L310,20 L358,39 L405,16 L452,29 L498,12 L546,35 L595,21 L642,38 L690,15 L738,30 L785,17 L834,37 L880,19 L928,33 L976,13 L1024,35 L1072,22 L1118,40 L1166,18 L1214,31 L1262,15 L1310,34 L1358,20 L1404,32 L1440,24 L1440,72 L0,72 Z"
        fill={bottomColor}
      />
    </svg>
  </div>
);

const MarqueeStrip = ({
  items = [
    'PREMIERE PRO',
    'DAVINCI RESOLVE',
    'COLOR GRADING',
    'CINEMATIC EDITS',
    'SOUND DESIGN',
    'INDIAN & INTERNATIONAL CLIENTS'
  ],
  reverse = false,
  accentRed = false
}) => {
  const repeated = [...items, ...items, ...items, ...items];
  return (
    <div
      className={`w-full overflow-hidden border-y-2 border-[#0D0D0D] py-2.5 select-none ${
        accentRed ? 'bg-[#FF0015] text-white' : 'bg-[#0D0D0D] text-white'
      }`}
    >
      <div
        className={`flex w-max items-center gap-4 sm:gap-6 whitespace-nowrap font-display text-[11px] sm:text-sm font-extrabold tracking-widest uppercase ${
          reverse ? 'animate-marquee-reverse' : 'animate-marquee'
        }`}
      >
        {repeated.map((text, idx) => (
          <span key={idx} className="inline-flex items-center gap-4 sm:gap-6">
            <span>{text}</span>
            <span className={accentRed ? 'text-[#0D0D0D]' : 'text-[#FF0015]'}>✦ ✚ ✦</span>
          </span>
        ))}
      </div>
    </div>
  );
};

const ViewfinderHeader = ({
  title,
  subtitle,
  lightText = true
}: {
  title: string;
  subtitle?: string;
  lightText?: boolean;
}) => (
  <div className="relative mx-auto max-w-4xl px-6 py-8 sm:py-10 text-center">
    <span
      className={`absolute top-0 left-0 sm:left-6 h-6 w-6 sm:h-8 sm:w-8 border-t-4 border-l-4 ${
        lightText ? 'border-white' : 'border-[#0D0D0D]'
      }`}
    />
    <span
      className={`absolute top-0 right-0 sm:right-6 h-6 w-6 sm:h-8 sm:w-8 border-t-4 border-r-4 ${
        lightText ? 'border-white' : 'border-[#0D0D0D]'
      }`}
    />
    <span
      className={`absolute bottom-0 left-0 sm:left-6 h-6 w-6 sm:h-8 sm:w-8 border-b-4 border-l-4 ${
        lightText ? 'border-white' : 'border-[#0D0D0D]'
      }`}
    />
    <span
      className={`absolute bottom-0 right-0 sm:right-6 h-6 w-6 sm:h-8 sm:w-8 border-b-4 border-r-4 ${
        lightText ? 'border-white' : 'border-[#0D0D0D]'
      }`}
    />

    {subtitle && (
      <div className="mb-2 inline-flex max-w-full items-center gap-2 rounded-full border border-[#FF0015]/40 bg-[#FF0015]/10 px-3 py-1 text-[10px] sm:text-xs font-bold tracking-widest text-[#FF0015] uppercase">
        <span className="h-2 w-2 shrink-0 rounded-full bg-[#FF0015] animate-pulse" />
        <span className="text-left">{subtitle}</span>
      </div>
    )}

    <h2 className="font-display text-[1.75rem] leading-none sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#FF0015] uppercase drop-shadow-[0_4px_24px_rgba(255,0,21,0.3)] break-words">
      {title}
    </h2>
  </div>
);

const BeforeAfterSlider = ({ item }: { item: ColorGrade }) => {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const updatePosition = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setSliderPos((x / rect.width) * 100);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;
    updatePosition(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;
    if (e.touches && e.touches[0]) {
      updatePosition(e.touches[0].clientX);
    }
  };

  useEffect(() => {
    const stopDrag = () => {
      isDragging.current = false;
    };
    window.addEventListener('mouseup', stopDrag);
    window.addEventListener('touchend', stopDrag);
    window.addEventListener('touchcancel', stopDrag);
    return () => {
      window.removeEventListener('mouseup', stopDrag);
      window.removeEventListener('touchend', stopDrag);
      window.removeEventListener('touchcancel', stopDrag);
    };
  }, []);

  return (
    <div className="group rounded-xl border-2 border-[#262626] bg-[#141414] p-3 sm:p-4 transition-all duration-300 hover:border-[#FF0015]">
      <div
        ref={containerRef}
        onMouseDown={(e) => {
          isDragging.current = true;
          updatePosition(e.clientX);
        }}
        onMouseMove={handleMouseMove}
        onTouchStart={(e) => {
          isDragging.current = true;
          if (e.touches[0]) updatePosition(e.touches[0].clientX);
        }}
        onTouchMove={handleTouchMove}
        style={{ touchAction: 'pan-y' }}
        className="relative aspect-video w-full cursor-ew-resize overflow-hidden rounded-lg select-none"
      >
        <img
          src={item.image}
          alt={item.title}
          draggable={false}
          style={{ filter: item.gradeFilter }}
          className="h-full w-full object-cover"
        />

        <span className="absolute top-3 right-3 z-10 rounded bg-[#FF0015] px-2.5 py-1 text-[10px] font-extrabold tracking-widest text-white uppercase shadow-md">
          FINAL GRADE
        </span>

        <div
          style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
          className="absolute inset-0 h-full w-full"
        >
          <img
            src={item.image}
            alt={`${item.title} LOG`}
            draggable={false}
            style={{ filter: 'grayscale(0.65) contrast(0.72) brightness(1.08)' }}
            className="h-full w-full object-cover"
          />
          <span className="absolute top-3 left-3 rounded bg-black/80 border border-white/20 px-2.5 py-1 text-[10px] font-bold tracking-widest text-neutral-300 uppercase">
            RAW / LOG
          </span>
        </div>

        <div
          style={{ left: `${sliderPos}%` }}
          className="absolute top-0 bottom-0 z-20 w-0.5 -translate-x-1/2 bg-[#FF0015] shadow-[0_0_12px_#FF0015]"
        >
          <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#FF0015] text-white shadow-lg transition-transform group-hover:scale-110">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <h3 className="font-display text-sm sm:text-lg font-extrabold text-white tracking-wide break-words">
            {item.title}
          </h3>
          <p className="text-xs text-neutral-400">{item.camera}</p>
        </div>
        <span className="rounded border border-[#FF0015]/40 bg-[#FF0015]/10 px-2.5 py-1 text-xs font-semibold text-[#FF0015]">
          {item.lut}
        </span>
      </div>
    </div>
  );
};
const BrandLogo = () => {
  const logoRef = useRef<HTMLAnchorElement>(null);
  const apertureRef = useRef<SVGSVGElement>(null);
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([]);
  const pillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Clean staggered entrance on page load
      gsap.fromTo(
        lettersRef.current,
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.025,
          ease: 'power3.out'
        }
      );

      // Slow continuous studio-reel rotation on the aperture icon
      gsap.to(apertureRef.current, {
        rotation: 360,
        duration: 18,
        repeat: -1,
        ease: 'none'
      });
    }, logoRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!logoRef.current) return;
    const rect = logoRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.22;

    gsap.to(logoRef.current, {
      x,
      y,
      duration: 0.3,
      ease: 'power2.out'
    });
  };

  const handleMouseEnter = () => {
    // Speed up aperture spin + crisp wave across letters
    gsap.to(apertureRef.current, {
      rotation: '+=120',
      duration: 0.5,
      ease: 'back.out(1.7)'
    });

    gsap.to(lettersRef.current, {
      y: -2.5,
      duration: 0.18,
      stagger: { each: 0.018, yoyo: true, repeat: 1 },
      ease: 'power2.out'
    });

    gsap.to(pillRef.current, {
      scaleX: 1,
      duration: 0.28,
      ease: 'power3.out'
    });
  };

  const handleMouseLeave = () => {
    gsap.to(logoRef.current, {
      x: 0,
      y: 0,
      duration: 0.4,
      ease: 'elastic.out(1, 0.5)'
    });

    gsap.to(pillRef.current, {
      scaleX: 0,
      duration: 0.25,
      ease: 'power2.in'
    });
  };

  const brandText = 'editedbyajay';

  return (
    <a
      ref={logoRef}
      href="#top"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group relative inline-flex items-center gap-2.5 py-1 pr-2 select-none"
    >
      {/* Minimalist Cinema Aperture / Reel Badge */}
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border-2 border-[#0D0D0D] bg-[#0D0D0D] text-white shadow-[2px_2px_0px_#FF0015] transition-colors duration-200 group-hover:bg-[#FF0015] group-hover:shadow-[2px_2px_0px_#0D0D0D]">
        <svg
          ref={apertureRef}
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        >
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="2.5" fill="currentColor" />
          <line x1="12" y1="3" x2="12" y2="7" />
          <line x1="12" y1="17" x2="12" y2="21" />
          <line x1="3" y1="12" x2="7" y2="12" />
          <line x1="17" y1="12" x2="21" y2="12" />
        </svg>
      </span>

      {/* Unified Lowercase Syne Wordmark */}
      <span className="relative flex items-center font-display text-base sm:text-lg font-extrabold tracking-tight lowercase text-[#0D0D0D]">
        {brandText.split('').map((char, index) => (
          <span
            key={index}
            ref={(el) => {
              lettersRef.current[index] = el;
            }}
            className={`inline-block ${
              index >= 8 ? 'text-[#FF0015]' : 'text-[#0D0D0D]'
            }`}
          >
            {char}
          </span>
        ))}
        <span className="text-[#0D0D0D]">.</span>

        {/* Crisp GSAP-driven underline */}
        <span
          ref={pillRef}
          style={{ transform: 'scaleX(0)', transformOrigin: 'left center' }}
          className="absolute -bottom-0.5 left-0 h-[2px] w-full bg-[#0D0D0D]"
        />
      </span>
    </a>
  );
};

// ============================================================================
// INTERACTION LAYER (additive)
// ============================================================================

const isDesktopPointer = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches;

const Reveal = ({
  children,
  delay = 0,
  className = ''
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal ${shown ? 'reveal-in' : ''} ${className}`}
    >
      {children}
    </div>
  );
};

const ScrollProgress = () => {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const p = h > 0 ? window.scrollY / h : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed top-0 left-0 z-[70] h-[3px] w-full">
      <div
        ref={barRef}
        style={{ transform: 'scaleX(0)', transformOrigin: 'left center' }}
        className="h-full w-full bg-[#FF0015] shadow-[0_0_10px_#FF0015]"
      />
    </div>
  );
};

const CustomCursor = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isDesktopPointer() || !dotRef.current || !ringRef.current) return;
    const dot = dotRef.current;
    const ring = ringRef.current;

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, opacity: 0 });
    const dx = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3.out' });
    const dy = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3.out' });
    const rx = gsap.quickTo(ring, 'x', { duration: 0.35, ease: 'power3.out' });
    const ry = gsap.quickTo(ring, 'y', { duration: 0.35, ease: 'power3.out' });

    const onMove = (e: MouseEvent) => {
      gsap.to([dot, ring], { opacity: 1, duration: 0.2, overwrite: 'auto' });
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
    };
    const onOver = (e: MouseEvent) => {
      const hot = (e.target as HTMLElement).closest('a, button, [data-cursor]');
      gsap.to(ring, {
        scale: hot ? 1.9 : 1,
        backgroundColor: hot ? 'rgba(255,0,21,0.12)' : 'rgba(255,0,21,0)',
        duration: 0.25,
        ease: 'power2.out'
      });
    };
    const onLeaveWindow = () => gsap.to([dot, ring], { opacity: 0, duration: 0.2 });

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseover', onOver);
    document.documentElement.addEventListener('mouseleave', onLeaveWindow);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      document.documentElement.removeEventListener('mouseleave', onLeaveWindow);
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        className="pointer-events-none fixed top-0 left-0 z-[80] hidden h-9 w-9 rounded-full border-2 border-[#FF0015] md:block"
      />
      <div
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 z-[80] hidden h-1.5 w-1.5 rounded-full bg-[#FF0015] md:block"
      />
    </>
  );
};

const Magnetic = ({ children }: { children: React.ReactNode }) => {
  const ref = useRef<HTMLSpanElement>(null);

  const onMove = (e: React.MouseEvent<HTMLSpanElement>) => {
    if (!ref.current || !isDesktopPointer()) return;
    const r = ref.current.getBoundingClientRect();
    gsap.to(ref.current, {
      x: (e.clientX - r.left - r.width / 2) * 0.3,
      y: (e.clientY - r.top - r.height / 2) * 0.3,
      duration: 0.3,
      ease: 'power2.out'
    });
  };
  const onLeave = () =>
    gsap.to(ref.current, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' });

  return (
    <span ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className="inline-block">
      {children}
    </span>
  );
};

const TiltCard = ({ children }: { children: React.ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current || !isDesktopPointer()) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(ref.current, {
      rotateY: px * 8,
      rotateX: -py * 8,
      transformPerspective: 900,
      duration: 0.3,
      ease: 'power2.out'
    });
  };
  const onLeave = () =>
    gsap.to(ref.current, { rotateX: 0, rotateY: 0, duration: 0.5, ease: 'power3.out' });

  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className="will-change-transform">
      {children}
    </div>
  );
};

const FloatingWhatsApp = ({ visible }: { visible: boolean }) => (
  <a
    href="https://wa.me/916201351331?text=Hi%20Ajay,%20I%20saw%20your%20portfolio%20and%20want%20to%20discuss%20an%20edit."
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat on WhatsApp"
    style={{ bottom: 'calc(1rem + env(safe-area-inset-bottom, 0px))' }}
    className={`fixed right-4 z-[60] md:hidden inline-flex items-center gap-2 rounded-full border-2 border-[#0D0D0D] bg-[#25D366] px-4 py-3 text-xs font-extrabold tracking-wider text-[#0D0D0D] uppercase shadow-[3px_3px_0px_#0D0D0D] transition-all duration-300 active:scale-95 ${
      visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
    }`}
  >
    <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/50" />
    <MessageCircle className="h-4 w-4" />
    <span>Let&apos;s talk</span>
  </a>
);

// ============================================================================
// MAIN APPLICATION
// ============================================================================

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeModalProject, setActiveModalProject] = useState<EditProject | null>(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const filteredEdits =
    selectedCategory === 'All'
      ? EDIT_PROJECTS
      : EDIT_PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#F2F2F2] text-[#0D0D0D] font-sans selection:bg-[#FF0015] selection:text-white">
      <ScrollProgress />
      <CustomCursor />
      <div className="grain pointer-events-none fixed inset-0 z-[45]" />
      <FloatingWhatsApp visible={scrollY > 500} />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Space+Grotesk:wght@400;500;600;700&family=Syne:wght@700;800&display=swap');

        html {
          scroll-behavior: smooth;
          -webkit-text-size-adjust: 100%;
        }

        .font-display {
          font-family: 'Syne', sans-serif;
        }
        .font-sans {
          font-family: 'Space Grotesk', sans-serif;
        }
        .font-hand {
          font-family: 'Caveat', cursive;
        }

        .bg-grid-light {
          background-color: #F2F2F2;
          background-image:
            linear-gradient(to right, #E0E0E0 1px, transparent 1px),
            linear-gradient(to bottom, #E0E0E0 1px, transparent 1px);
          background-size: 24px 24px;
        }

        .bg-grid-dark {
          background-color: #0D0D0D;
          background-image:
            linear-gradient(to right, #1E1E1E 1px, transparent 1px),
            linear-gradient(to bottom, #1E1E1E 1px, transparent 1px);
          background-size: 24px 24px;
        }

        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-reverse {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }
        .animate-marquee {
          animation: marquee 24s linear infinite;
        }
        .animate-marquee-reverse {
          animation: marquee-reverse 26s linear infinite;
        }
        @import url('https://fonts.googleapis.com/css2?family=Anton&family=Caveat:wght@600;700&family=Space+Grotesk:wght@400;500;600;700&family=Syne:wght@700;800&display=swap');

.font-logo {
  font-family: 'Anton', sans-serif;
}

@keyframes rgb-split {
  0%, 100% {
    text-shadow: 0 0 0 transparent;
  }
  25% {
    text-shadow: -1.5px 0 #FF0015, 1.5px 0 #00E5FF;
  }
  50% {
    text-shadow: 1.5px 0 #FF0015, -1.5px 0 #00E5FF;
  }
  75% {
    text-shadow: -1px 0 #FF0015, 1px 0 #00E5FF;
  }
}

.group:hover .logo-glitch {
  animation: rgb-split 0.32s steps(2, end) infinite;
}

        /* ---------- reveal on scroll ---------- */
        .reveal {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.7s cubic-bezier(0.2, 0.7, 0.2, 1),
                      transform 0.7s cubic-bezier(0.2, 0.7, 0.2, 1);
        }
        .reveal-in { opacity: 1; transform: none; }

        /* ---------- film grain ---------- */
        .grain {
          background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
          opacity: 0.05;
          mix-blend-mode: multiply;
        }

        /* ---------- shine sweep on CTA ---------- */
        .shine { position: relative; overflow: hidden; }
        .shine::after {
          content: '';
          position: absolute;
          top: 0; left: -80%;
          width: 50%; height: 100%;
          background: linear-gradient(100deg, transparent, rgba(255,255,255,0.55), transparent);
          transform: skewX(-20deg);
          animation: shine-sweep 3.2s ease-in-out infinite;
        }
        @keyframes shine-sweep {
          0%, 55% { left: -80%; }
          100% { left: 140%; }
        }

        /* ---------- modal pop ---------- */
        @keyframes backdrop-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes modal-pop {
          from { opacity: 0; transform: translateY(24px) scale(0.96); }
          to { opacity: 1; transform: none; }
        }
        .modal-backdrop { animation: backdrop-in 0.25s ease-out both; }
        .modal-panel { animation: modal-pop 0.35s cubic-bezier(0.2, 0.8, 0.2, 1) both; }

        /* ---------- tap feedback for phones ---------- */
        @media (hover: none) {
          .tap-press:active { transform: scale(0.97); transition: transform 0.12s ease; }
        }

        /* ---------- respect reduced motion ---------- */
        @media (prefers-reduced-motion: reduce) {
          .reveal { opacity: 1; transform: none; transition: none; }
          .shine::after, .modal-backdrop, .modal-panel { animation: none; }
        }
      `}</style>

      {/* TOP STICKY EDITORIAL NAV BAR */}
      <header className="sticky top-0 z-40 border-b-2 border-[#0D0D0D] bg-[#F2F2F2]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-8">
          <BrandLogo />

          <nav className="hidden md:flex items-center gap-6 text-xs font-bold tracking-widest uppercase">
            <a href="#bio" className="hover:text-[#FF0015] transition-colors">
              About
            </a>
            <a href="#stu" className="hover:text-[#FF0015] transition-colors">
              The Stu
            </a>
            <a href="#edits" className="hover:text-[#FF0015] transition-colors">
              Edits
            </a>
            {/* <a href="#color" className="hover:text-[#FF0015] transition-colors">
              Color Grade
            </a> */}
            {/* <a href="#thumbnails" className="hover:text-[#FF0015] transition-colors">
              Thumbnails
            </a> */}
          </nav>

          <Magnetic>
            <a
              href="#contact"
              className="shine inline-flex items-center gap-1.5 rounded border-2 border-[#0D0D0D] bg-[#FF0015] px-3 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-extrabold tracking-wider text-white uppercase shadow-[3px_3px_0px_#0D0D0D] transition-all hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_#0D0D0D]"
            >
              <span>Book Edit</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </Magnetic>
        </div>

        {/* Mobile-only scrollable nav (same links as desktop nav) */}
        <nav className="no-scrollbar flex md:hidden items-center gap-5 overflow-x-auto border-t border-[#0D0D0D]/15 px-4 py-2 text-[11px] font-bold tracking-widest uppercase whitespace-nowrap">
          <a href="#bio" className="hover:text-[#FF0015] transition-colors">
            About
          </a>
          <a href="#stu" className="hover:text-[#FF0015] transition-colors">
            The Stu
          </a>
          <a href="#edits" className="hover:text-[#FF0015] transition-colors">
            Edits
          </a>
          {/* <a href="#color" className="hover:text-[#FF0015] transition-colors">
            Color Grade
          </a> */}
          {/* <a href="#thumbnails" className="hover:text-[#FF0015] transition-colors">
            Thumbnails
          </a> */}
        </nav>
      </header>

      {/* SECTION 0: HERO & BIO SECTION (LIGHT GRID PAPER) */}
      <section id="top" className="bg-grid-light relative pt-8 sm:pt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          {/* Top Giant Header "PORTFOLIO 2026" */}
          <div className="relative text-center">
            <div className="mb-3 flex flex-wrap items-center justify-center sm:justify-between gap-x-4 gap-y-1 text-[10px] sm:text-xs font-bold tracking-widest text-neutral-600 uppercase">
              <span>VIDEO EDITOR / COLORIST</span>
              <span className="inline-flex items-center gap-1.5 text-[#FF0015]">
                <span className="h-2 w-2 rounded-full bg-[#FF0015] animate-ping" />
                OPEN FOR INDIAN & INTERNATIONAL CLIENTS
              </span>
              <span>2027 EDITION</span>
            </div>

            <div className="relative inline-block max-w-full">
              {/* FIX: font size scaled to viewport so "PORTFOLIO" never goes out of the screen */}
              <h1 className="font-display text-[8.4vw] lg:text-[7.2rem] font-extrabold tracking-tighter text-[#0D0D0D] uppercase leading-[0.9] whitespace-nowrap">
                PORTFO
                <span className="relative inline-flex items-center justify-center mx-1 sm:mx-2 align-middle">
                  <span className="inline-flex h-[8.4vw] w-[8.4vw] lg:h-20 lg:w-20 items-center justify-center rounded-full border-[3px] border-[#0D0D0D] bg-white shadow-[3px_3px_0px_#FF0015]">
                    <svg viewBox="0 0 64 64" className="h-[7vw] w-[7vw] lg:h-14 lg:w-14">
                      <circle cx="32" cy="34" r="16" fill="#F2F2F2" stroke="#0D0D0D" strokeWidth="3" />
                      <path
                        d="M16 28 C16 14, 48 14, 48 28 C44 22, 34 25, 26 21 C22 24, 18 25, 16 28 Z"
                        fill="#0D0D0D"
                      />
                      <circle cx="26" cy="33" r="2.2" fill="#0D0D0D" />
                      <circle cx="38" cy="33" r="2.2" fill="#0D0D0D" />
                      <path
                        d="M27 41 Q32 44 37 41"
                        fill="none"
                        stroke="#0D0D0D"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </span>
                LIO
              </h1>

              {/* Handwritten Annotation Arrow */}
              <div className="mt-2 sm:mt-0 sm:absolute sm:-bottom-9 sm:right-6 flex items-center justify-center gap-1.5 text-[#0D0D0D]">
                <svg
                  viewBox="0 0 40 36"
                  className="h-6 w-7 text-[#FF0015] -rotate-12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path d="M32 30 C16 28, 12 18, 12 6" strokeLinecap="round" />
                  <path d="M6 12 L12 5 L19 11" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="font-hand text-3xl sm:text-4xl font-bold tracking-wide text-[#0D0D0D]">
                  Ajay
                </span>
              </div>
            </div>

            <div className="mt-8 sm:mt-12 flex items-center justify-center gap-4 text-lg sm:text-xl text-[#0D0D0D]">
              <span>✹</span>
              <span className="text-[#FF0015]">✦</span>
              <span>♣</span>
            </div>
          </div>

          {/* 3-COLUMN BENTO BIO (CRISP & CONCISE) */}
          <div id="bio" className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-12 items-start">
            {/* Left Column: Editorial Portrait Frame with Crop Handles */}
            <Reveal className="md:col-span-3">
              <div className="flex justify-center">
                <div className="relative w-56 sm:w-64 border-2 border-[#FF0015]/70 bg-white p-2 shadow-md">
                  <span className="absolute -top-1.5 -left-1.5 h-3 w-3 border-2 border-[#0D0D0D] bg-white" />
                  <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 h-3 w-3 border-2 border-[#0D0D0D] bg-white" />
                  <span className="absolute -top-1.5 -right-1.5 h-3 w-3 border-2 border-[#0D0D0D] bg-white" />
                  <span className="absolute top-1/2 -left-1.5 -translate-y-1/2 h-3 w-3 border-2 border-[#0D0D0D] bg-white" />
                  <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 h-3 w-3 border-2 border-[#0D0D0D] bg-white" />
                  <span className="absolute -bottom-1.5 -left-1.5 h-3 w-3 border-2 border-[#0D0D0D] bg-white" />
                  <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 h-3 w-3 border-2 border-[#0D0D0D] bg-white" />
                  <span className="absolute -bottom-1.5 -right-1.5 h-3 w-3 border-2 border-[#0D0D0D] bg-white" />

                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F2F2F2]">
                    <img
                      src="/prt.PNG"
                      alt="Ajay Portrait"
                      className="h-full w-full object-cover object-top"
                    />
                    <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between bg-black/85 px-2 py-1 text-[10px] font-bold text-white">
                      <span>editedbyajay</span>
                      <span className="text-[#FF0015]">REC ●</span>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Center Column: Short, Punchy HELLO Intro */}
            <Reveal delay={120} className="md:col-span-5">
              <div className="space-y-4">
                <div>
                  <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0D0D0D] uppercase">
                    HELLO<span className="text-[#FF0015]">.</span>
                  </h2>
                  <p className="mt-1 font-hand text-2xl font-bold text-[#FF0015]">
                    Crafting Cinematic Stories
                  </p>
                </div>

                <div className="space-y-3 text-sm sm:text-base leading-relaxed text-neutral-800">
                  <p className="font-bold text-[#0D0D0D]">
                    Hi, I'm Ajay — a Video Editor & Colorist.
                  </p>
                  <p>
                    I turn your wedding and pre-wedding footage into romantic, cinematic films, with
                    smooth pacing, soft film-style color grading, and music-synced cuts that make every
                    moment feel special.
                  </p>
                  <p className="font-medium text-[#0D0D0D]">
                    Available for both <span className="text-[#FF0015] font-bold">Indian</span> and{' '}
                    <span className="text-[#FF0015] font-bold">International</span> clients—working
                    across wedding films, pre-wedding shoots, highlight reels, and Instagram reels.
                  </p>
                </div>

                <div className="border-t-2 border-[#0D0D0D]/15 pt-4">
                  <h3 className="font-display text-sm font-extrabold tracking-wider text-[#0D0D0D] uppercase">
                    CORE FOCUS
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm font-semibold text-neutral-700">
                    Wedding Films • Pre-Wedding Edits • Color Grading • Highlight Reels • Instagram Reels
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Right Column: Software Badges & Experience */}
            <Reveal delay={240} className="md:col-span-4">
              <div className="space-y-5">
                <div>
                  <h3 className="font-display text-sm font-extrabold tracking-wider text-[#0D0D0D] uppercase mb-3">
                    SOFTWARE
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {[
                      { name: 'Premiere Pro', logo: '/logos/premire_pro.jpg' },
                      { name: 'DaVinci Resolve', logo: '/logos/dr.png' },
                      { name: 'After Effects', logo: '/logos/adobe_ae.jpg' }
                    ].map((tool) => (
                      <div
                        key={tool.name}
                        className="flex items-center gap-2.5 rounded-lg border-2 border-[#0D0D0D] bg-white p-2 shadow-[2px_2px_0px_#0D0D0D]"
                      >
                        <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded">
                          <Image
                            src={tool.logo}
                            alt={tool.name}
                            fill
                            sizes="36px"
                            className="object-contain"
                          />
                        </div>
                        <span className="text-xs font-bold leading-tight text-[#0D0D0D]">
                          {tool.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 border-t-2 border-[#0D0D0D]/15 pt-4">
                  <h3 className="font-display text-sm font-extrabold tracking-wider text-[#0D0D0D] uppercase">
                    EXPERIENCE
                  </h3>
                  <div className="rounded-lg border-2 border-[#0D0D0D] bg-white p-3 shadow-[3px_3px_0px_#FF0015]">
                    <span className="inline-block rounded bg-[#FF0015] px-2 py-0.5 text-[10px] font-extrabold text-white uppercase">
                      2023 — PRESENT
                    </span>
                    <p className="mt-1.5 text-sm font-extrabold text-[#0D0D0D]">
                      Freelance Video Editor & Colorist
                    </p>
                    <p className="text-xs text-neutral-600">
                      India & Global Clients • Commercials, YouTube & Reels
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

                {/* CENTERPIECE OVERLAPPING TORN-PAPER BANNER + AJAY CUTOUT PORTRAIT */}
        <div className="relative mt-44 sm:mt-40 md:mt-36">
          <TornPaperDivider topColor="transparent" bottomColor="#0D0D0D" />

          {/* Fixed-height banner so the cutout can be sized relative to it */}
          <div className="relative bg-[#0D0D0D] h-[250px] sm:h-[320px] md:h-[400px] overflow-visible">
            {/* Background Kinetic Marquee (vertically centered) */}
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden select-none pointer-events-none">
              <div className="flex w-max animate-marquee items-center gap-6 sm:gap-8 whitespace-nowrap font-display text-6xl sm:text-8xl md:text-9xl font-extrabold tracking-tight text-white/95 uppercase">
                {[
                  'VIDEO EDITOR',
                  'COLORIST',
                  'AJAY',
                  '2027',
                  'CINEMATIC CUTS',
                  'DAVINCI RESOLVE',
                  'VIDEO EDITOR',
                  'COLORIST',
                  'AJAY',
                  '2026'
                ].map((word, idx) => (
                  <span key={idx} className="inline-flex items-center gap-6 sm:gap-8">
                    <span>{word}</span>
                    <span className="text-[#FF0015] text-4xl sm:text-6xl">✹</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Foreground Cutout Portrait (red border is part of the PNG) */}
            <div
              style={{
                transform: `translateY(${Math.max(-20, Math.min(14, -scrollY * 0.035))}px)`
              }}
              className="pointer-events-none absolute inset-x-0 bottom-0 h-full z-20 flex items-end justify-center transition-transform duration-150 ease-out"
            >
              {/* Image is taller than the banner, so the head breaks out through the torn paper */}
              <div className="relative flex h-[145%] sm:h-[150%] md:h-[155%] items-end justify-center">
                <img
                  src="/ajay-cutout.png"
                  alt="Ajay Cutout"
                  className="h-full w-auto max-w-none object-contain object-bottom drop-shadow-[0_14px_28px_rgba(0,0,0,0.65)]"
                />

                <div className="absolute bottom-4 sm:bottom-8 -right-2 sm:-right-6 rotate-6 rounded border-2 border-[#0D0D0D] bg-white px-2.5 sm:px-3.5 py-1 text-[10px] sm:text-xs font-extrabold tracking-wider text-[#0D0D0D] uppercase shadow-[3px_3px_0px_#FF0015]">
                  AJAY • 2027
                </div>
              </div>
            </div>
          </div>

          <TornPaperDivider topColor="#0D0D0D" bottomColor="#F2F2F2" flip />
        </div>
      </section>

      {/* SECTION: "THE STU" POLAROIDS (LIGHT GRID PAPER) */}
      <section id="stu" className="bg-grid-light py-14 sm:py-24 overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <Reveal>
            <div className="text-center mb-10 sm:mb-14">
              <span className="text-xs font-extrabold tracking-[0.25em] text-[#FF0015] uppercase">
                BEHIND THE TIMELINE
              </span>
              <h2 className="mt-1 font-display text-4xl sm:text-6xl font-extrabold tracking-tight text-[#0D0D0D] uppercase">
                THE STU
              </h2>
            </div>
          </Reveal>

          <div className="mx-auto grid max-w-md sm:max-w-xl md:max-w-none grid-cols-1 gap-9 sm:gap-10 md:gap-7 md:grid-cols-3 items-stretch">
            {POLAROIDS.map((card, i) => (
              <Reveal key={card.id} delay={i * 120} className="h-full">
                <div
                  className={`tap-press group relative flex h-full flex-col justify-between transform ${card.tilt} cursor-pointer rounded-sm border border-neutral-300 bg-white p-3 sm:p-3.5 pb-5 sm:pb-6 shadow-[0_14px_30px_rgba(0,0,0,0.14)] transition-all duration-300 hover:rotate-0 hover:scale-[1.03] hover:z-10 hover:shadow-[0_22px_45px_rgba(255,0,21,0.2)]`}
                >
                  {/* Masking Tape Accent */}
                  <div className="absolute -top-3 left-1/2 z-10 h-5 sm:h-6 w-16 sm:w-20 -translate-x-1/2 rotate-1 bg-amber-100/85 border border-amber-200/60 shadow-xs" />

                  {/* Responsive 4:3 Image Container */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-900">
                    <Image
                      src={card.image}
                      alt={card.author}
                      fill
                      sizes="(max-width: 640px) 92vw, (max-width: 768px) 540px, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Handwritten Caption */}
                  <div className="mt-4 px-1 text-center">
                    <p className="font-hand text-xl sm:text-2xl font-bold leading-snug text-[#0D0D0D]">
                      {card.quote}
                    </p>
                    <p className="mt-1.5 font-hand text-base sm:text-lg font-semibold text-[#FF0015]">
                      {card.author}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <MarqueeStrip />

      {/* SECTION 01: CINEMATIC EDITS & REELS (DARK GRID CANVAS) */}
      <section id="edits" className="bg-grid-dark py-14 sm:py-24 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="relative mb-10 sm:mb-12 overflow-hidden rounded-2xl border-2 border-[#262626] bg-[#121212] py-8 sm:py-14 px-3 sm:px-4">
            <img
              src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1400&q=60"
              alt="Editing Studio Backdrop"
              className="absolute inset-0 h-full w-full object-cover opacity-20 blur-[2px]"
            />
            <div className="relative z-10">
              <Reveal>
                <ViewfinderHeader
                  title="SELECTED CUTS"
                  subtitle="WEDDINGS • COMMERCIALS • MUSIC VIDEOS • REELS"
                />
              </Reveal>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
                {['All', 'Wedding Trailer', 'Pre-Wedding', 'Reels'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`tap-press rounded-full border-2 px-3.5 sm:px-4 py-1.5 text-[11px] sm:text-xs font-extrabold tracking-wider uppercase transition-all cursor-pointer ${
                      selectedCategory === cat
                        ? 'border-[#FF0015] bg-[#FF0015] text-white shadow-[0_0_16px_rgba(255,0,21,0.5)]'
                        : 'border-white/25 bg-black/60 text-neutral-300 hover:border-white hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:gap-7 md:grid-cols-2">
            {filteredEdits.map((project, i) => (
              <Reveal key={project.id} delay={i * 90}>
                <TiltCard>
                  <div
                    onClick={() => setActiveModalProject(project)}
                    className="tap-press group cursor-pointer overflow-hidden rounded-xl border-2 border-[#262626] bg-[#141414] transition-all duration-300 hover:-translate-y-1 hover:border-[#FF0015] hover:shadow-[0_12px_32px_rgba(255,0,21,0.22)]"
                  >
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#141414]">
                      <Image
                        src={project.thumbnail}
                        alt={project.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                      />

                      <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        <span className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-white bg-[#FF0015] text-white shadow-[0_0_24px_rgba(255,0,21,0.7)]">
                          <Play className="h-6 w-6 fill-current ml-0.5" />
                        </span>
                      </div>

                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                      <div className="absolute top-2 left-2 sm:top-3 sm:left-3 flex max-w-[65%] flex-wrap items-center gap-1.5 sm:gap-2">
                        <span className="rounded bg-[#FF0015] px-2 sm:px-2.5 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-extrabold tracking-wider text-white uppercase">
                          {project.software}
                        </span>
                        <span className="rounded bg-black/80 border border-white/15 px-1.5 sm:px-2 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-bold text-neutral-200">
                          {project.category}
                        </span>
                      </div>

                      <span className="absolute top-2 right-2 sm:top-3 sm:right-3 inline-flex items-center gap-1 rounded bg-black/85 border border-white/15 px-2 sm:px-2.5 py-0.5 sm:py-1 text-[11px] sm:text-xs font-bold text-white">
                        <Clock className="h-3 w-3 text-[#FF0015]" />
                        {project.duration}
                      </span>

                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full border-2 border-white bg-[#FF0015]/90 text-white shadow-xl transition-transform duration-300 group-hover:scale-110">
                          <Play className="h-5 w-5 sm:h-6 sm:w-6 fill-current ml-0.5" />
                        </span>
                      </div>

                      <div className="absolute bottom-2 left-3 right-3 sm:bottom-3 sm:left-4 sm:right-4 flex items-end justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[9px] sm:text-[11px] font-bold tracking-widest text-neutral-300 uppercase">
                            {project.client} • {project.fps}
                          </p>
                          <h3 className="font-display text-sm sm:text-xl font-extrabold text-white tracking-tight leading-tight">
                            {project.title}
                          </h3>
                        </div>
                        <Maximize2 className="h-5 w-5 shrink-0 text-white/70 group-hover:text-[#FF0015] transition-colors" />
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <MarqueeStrip
        reverse
        accentRed
        items={[
          'S-LOG3 TO REC.709',
          'KODAK 2383 LUT',
          'HALATION & GRAIN',
          'SKIN TONE ISOLATION',
          'DAVINCI COLORIST'
        ]}
      />

      {/* SECTION 02: INTERACTIVE COLOR GRADING (DARK GRID CANVAS) */}
      {/* <section id="color" className="bg-grid-dark py-14 sm:py-24 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="mb-10 sm:mb-12">
            <ViewfinderHeader
              subtitle="DRAG SLIDER TO COMPARE RAW LOG VS. FINAL GRADE"
              title="COLOR GRADING"
              lightText
            />
          </div>

          <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2">
            {COLOR_GRADES.map((item) => (
              <BeforeAfterSlider key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section> */}

      <TornPaperDivider topColor="#0D0D0D" bottomColor="#F2F2F2" />

      {/* SECTION 03: THUMBNAILS & VISUALS (LIGHT GRID CANVAS) */}
      {/* <section id="thumbnails" className="bg-grid-light py-14 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="mb-10 sm:mb-12">
            <ViewfinderHeader
              subtitle="HIGH-CTR PACKAGING & VISUAL DESIGN"
              title="THUMBNAILS & VISUALS"
              lightText={false}
            />
          </div>

          <div className="grid grid-cols-1 gap-6 sm:gap-7 sm:grid-cols-2 lg:grid-cols-3 pr-1.5 sm:pr-0">
            {THUMBNAILS.map((thumb) => (
              <div
                key={thumb.id}
                className="group overflow-hidden rounded-xl border-2 border-[#0D0D0D] bg-white shadow-[5px_5px_0px_#FF0015] transition-all duration-300 hover:-translate-y-1 hover:shadow-[8px_8px_0px_#0D0D0D]"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-black">
                  <img
                    src={thumb.image}
                    alt={thumb.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-2.5 left-2.5 rounded border border-[#0D0D0D] bg-[#FF0015] px-2 py-0.5 text-[10px] font-extrabold tracking-wider text-white uppercase">
                    {thumb.tag}
                  </span>
                </div>

                <div className="p-4">
                  <h3 className="font-display text-sm sm:text-base font-extrabold text-[#0D0D0D] leading-snug">
                    {thumb.title}
                  </h3>
                  <div className="mt-3 flex items-center justify-between border-t border-neutral-200 pt-2.5 text-xs font-bold">
                    <span className="inline-flex items-center gap-1 text-neutral-700">
                      <Eye className="h-3.5 w-3.5 text-[#FF0015]" />
                      {thumb.views}
                    </span>
                    <span className="rounded bg-[#0D0D0D] px-2 py-0.5 text-[11px] text-white">
                      {thumb.ctr}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      <MarqueeStrip />

      {/* FOOTER: "GRACIAS" (RESPONSIVE NO-CLIP) & DIRECT ACTION CONTACTS */}
      <footer id="contact" className="bg-grid-light pt-14 pb-16 overflow-visible">
        <div className="mx-auto max-w-6xl px-4 sm:px-8 text-center">
          <div className="flex items-center justify-center gap-4 text-lg text-[#0D0D0D] mb-3">
            <span>✹</span>
            <span className="text-[#FF0015]">✦</span>
            <span>♣</span>
          </div>

          {/* FIX: smaller fluid size so GRACIAS fits fully inside the phone screen */}
          <Reveal>
            <h2 className="mx-auto max-w-full px-2 font-display text-[10vw] lg:text-8xl font-extrabold tracking-tight text-[#0D0D0D] uppercase leading-[1.05] whitespace-nowrap">
              GRACIAS<span className="text-[#FF0015]">.</span>
            </h2>

            <p className="mx-auto mt-4 max-w-lg text-sm sm:text-base font-medium text-neutral-700">
              Working with Indian &amp; International clients. Tap below to email, message on
              WhatsApp, call, or connect on Instagram.
            </p>
          </Reveal>

          {/* Direct Action Links */}
          <Reveal delay={150}>
            <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-4 px-1 sm:px-0">
              {/* Email -> Opens Mail App */}
              <a
                href="mailto:ajaykumar9113445926@gmail.com?subject=Video%20Editing%20Inquiry"
                className="tap-press group inline-flex items-center justify-center gap-2.5 rounded-lg border-2 border-[#0D0D0D] bg-white px-4 py-3 sm:py-2.5 text-xs sm:text-sm font-extrabold text-[#0D0D0D] shadow-[4px_4px_0px_#0D0D0D] transition-all hover:bg-[#FF0015] hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#FF0015] group-hover:text-white" />
                <span className="break-all">ajaykumar9113445926@gmail.com</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 opacity-70" />
              </a>

              {/* WhatsApp -> Opens WhatsApp Chat */}
              <a
                href="https://wa.me/916201351331?text=Hi%20Ajay,%20I%20saw%20your%20portfolio%20and%20want%20to%20discuss%20an%20edit."
                target="_blank"
                rel="noopener noreferrer"
                className="tap-press group inline-flex items-center justify-center gap-2.5 rounded-lg border-2 border-[#0D0D0D] bg-white px-4 py-3 sm:py-2.5 text-xs sm:text-sm font-extrabold text-[#0D0D0D] shadow-[4px_4px_0px_#0D0D0D] transition-all hover:bg-[#25D366] hover:text-[#0D0D0D]"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#25D366] group-hover:text-[#0D0D0D]" />
                <span>WhatsApp</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 opacity-70" />
              </a>

              {/* Phone -> Opens Dialer */}
              <a
                href="tel:+916201351331"
                className="tap-press group inline-flex items-center justify-center gap-2.5 rounded-lg border-2 border-[#0D0D0D] bg-white px-4 py-3 sm:py-2.5 text-xs sm:text-sm font-extrabold text-[#0D0D0D] shadow-[4px_4px_0px_#0D0D0D] transition-all hover:bg-[#FF0015] hover:text-white"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#FF0015] group-hover:text-white" />
                <span>+91 62013 51331</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 opacity-70" />
              </a>

              {/* Instagram -> Opens Instagram Profile */}
              <a
                href="https://www.instagram.com/editedbyajay_01"
                target="_blank"
                rel="noopener noreferrer"
                className="tap-press group inline-flex items-center justify-center gap-2.5 rounded-lg border-2 border-[#0D0D0D] bg-white px-4 py-3 sm:py-2.5 text-xs sm:text-sm font-extrabold text-[#0D0D0D] shadow-[4px_4px_0px_#FF0015] transition-all hover:bg-[#0D0D0D] hover:text-white"
              >
                <Instagram className="h-4 w-4 shrink-0 text-[#FF0015]" />
                <span>Instagram</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 opacity-70" />
              </a>
            </div>
          </Reveal>

          <div className="mt-14 border-t-2 border-[#0D0D0D]/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] sm:text-xs font-bold text-neutral-600 uppercase">
            <span>© 2026 AJAY. ALL RIGHTS RESERVED.</span>
            <span>PREMIERE PRO • DAVINCI RESOLVE • STORYTELLING</span>
          </div>
        </div>
      </footer>

      <div className="overflow-hidden border-y-2 border-[#0D0D0D] bg-[#FF0015] py-2.5 text-white select-none">
  <div className="flex w-max animate-marquee whitespace-nowrap font-display text-sm sm:text-base font-extrabold tracking-widest uppercase">
    {Array.from({ length: 6 }).map((_, i) => (
      <span key={i} className="mx-6">
        GOT RAW FOOTAGE? LET&apos;S CUT IT &nbsp;•&nbsp; AVAILABLE FOR FREELANCE &nbsp;•&nbsp; INDIA &amp; WORLDWIDE &nbsp;•&nbsp;
      </span>
    ))}
  </div>
</div>

      {/* INTERACTIVE REEL / EDIT CASE STUDY MODAL */}
      {activeModalProject && (
        <div
          onClick={() => setActiveModalProject(null)}
          className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="modal-panel relative w-full max-w-3xl max-h-[90vh] overflow-y-auto overflow-x-hidden rounded-2xl border-2 border-[#FF0015] bg-[#121212] text-white shadow-[0_24px_60px_rgba(255,0,21,0.3)]"
          >
            <button
              onClick={() => setActiveModalProject(null)}
              aria-label="Close modal"
              className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/80 text-white hover:bg-[#FF0015] transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-video w-full bg-black">
              {activeModalProject.videoUrl ? (
                <iframe
                  src={activeModalProject.videoUrl}
                  title={activeModalProject.title}
                  allow="autoplay; fullscreen"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              ) : (
                <>
                  <Image
                    src={activeModalProject.thumbnail}
                    alt={activeModalProject.title}
                    fill
                    sizes="100vw"
                    className="object-contain"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 p-4 sm:p-6 text-center">
                    <span className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-[#FF0015] text-white shadow-lg animate-pulse">
                      <Play className="h-6 w-6 sm:h-7 sm:w-7 fill-current ml-0.5" />
                    </span>
                    <p className="mt-3 rounded bg-black/80 px-3 py-1 text-[10px] sm:text-xs font-bold tracking-widest text-neutral-200 uppercase">
                      PREVIEW REEL • {activeModalProject.duration} • {activeModalProject.fps}
                    </p>
                  </div>
                </>
              )}
            </div>

            <div className="p-4 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded bg-[#FF0015] px-2.5 py-0.5 text-xs font-extrabold uppercase">
                  {activeModalProject.software}
                </span>
                <span className="text-xs font-bold text-neutral-400">
                  CLIENT: {activeModalProject.client} ({activeModalProject.year})
                </span>
              </div>

              <h3 className="mt-2 font-display text-xl sm:text-2xl font-extrabold text-white">
                {activeModalProject.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                {activeModalProject.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}