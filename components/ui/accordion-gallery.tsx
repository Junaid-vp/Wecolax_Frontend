"use client";

import { useRef, useEffect, useState, useCallback, CSSProperties, KeyboardEvent, MouseEvent } from 'react';
import { gsap } from 'gsap';
import Image from 'next/image';

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

export interface AccordionGalleryItem {
  image: string;
  label?: string;
  link?: string;
  linkedin?: string;
  instagram?: string;
  alt?: string;
  imageClass?: string;
}

export interface AccordionGalleryProps {
  items?: AccordionGalleryItem[];
  defaultIndex?: number;
  accentColor?: string;
  overlayColor?: string;
  textColor?: string;
  height?: number;
  gap?: number;
  radius?: number;
  expandRatio?: number;
  orientation?: 'horizontal' | 'vertical';
  duration?: number;
  ease?: string;
  parallax?: number;
  tilt?: number;
  stagger?: number;
  trigger?: 'hover' | 'click';
  showLabels?: boolean;
  grayscale?: boolean;
  className?: string;
}

const DEFAULT_ITEMS: AccordionGalleryItem[] = [
  { image: 'https://picsum.photos/id/1015/900/1200', label: 'Canyon', link: '#' },
  { image: 'https://picsum.photos/id/1018/900/1200', label: 'Ridgeline', link: '#' },
  { image: 'https://picsum.photos/id/1039/900/1200', label: 'Falls', link: '#' },
  { image: 'https://picsum.photos/id/1043/900/1200', label: 'Harbour', link: '#' },
  { image: 'https://picsum.photos/id/1044/900/1200', label: 'Skyline', link: '#' }
];

const AccordionGallery = ({
  items = DEFAULT_ITEMS,
  defaultIndex = 2,
  accentColor = '#ffffff',
  overlayColor = '#060010',
  textColor = '#ffffff',
  height = 460,
  gap = 10,
  radius = 48,
  expandRatio = 0.52,
  orientation = 'horizontal',
  duration = 0.6,
  ease = 'power3.out',
  parallax = 0.5,
  tilt = 8,
  stagger = 0.06,
  trigger = 'hover',
  showLabels = true,
  grayscale = true,
  className = ''
}: AccordionGalleryProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLElement | null)[]>([]);
  const mediaRefs = useRef<(HTMLElement | null)[]>([]);
  const barRefs = useRef<(HTMLElement | null)[]>([]);
  const textRefs = useRef<(HTMLElement | null)[]>([]);
  const collapsedTextRefs = useRef<(HTMLElement | null)[]>([]);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const firstRunRef = useRef(true);
  const mediaSizeRef = useRef(320);

  const vertical = orientation === 'vertical';
  const count = items.length;
  const [active, setActive] = useState(Math.min(Math.max(defaultIndex, 0), count - 1));

  const prefersReduced =
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false;

  const overlayBg = `linear-gradient(180deg, transparent 45%, color-mix(in srgb, ${overlayColor} 78%, transparent) 100%), color-mix(in srgb, ${overlayColor} calc(var(--ag-dim, 0.35) * 100%), transparent)`;

  const applyLayout = useCallback(
    (animate: boolean) => {
      const panels = panelRefs.current;
      if (!panels.length) return;

      const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
      const effectiveRatio = isMobile ? Math.max(0.65, expandRatio) : expandRatio;
      
      const r = Math.min(Math.max(effectiveRatio, 0.2), 0.9);
      const grow = count > 1 ? (r * (count - 1)) / (1 - r) : 1;
      const mediaSize = mediaSizeRef.current;

      tlRef.current?.kill();
      const dur = animate && !prefersReduced ? duration : 0;
      const tl = gsap.timeline();

      panels.forEach((panel, i) => {
        if (!panel) return;
        const isActive = i === active;
        const media = mediaRefs.current[i];
        const text = textRefs.current[i];
        const collapsedText = collapsedTextRefs.current[i];

        const rot = isActive ? 0 : i < active ? tilt : -tilt;
        const rotProp = vertical ? { rotateX: -rot } : { rotateY: rot };

        const panelAnim: Record<string, unknown> = { flexGrow: isActive ? grow : 1, duration: dur, ease };
        if (tilt > 0) Object.assign(panelAnim, rotProp);
        tl.to(panel, panelAnim, 0);

        if (media) {
          const drift = Math.max(-1.5, Math.min(1.5, active - i));
          const shift = drift * parallax * mediaSize * 0.06;
          const gray = grayscale ? (isActive ? 0 : 1) : 0;
          tl.to(
            media,
            {
              xPercent: -50,
              yPercent: -50,
              x: vertical ? 0 : isActive ? 0 : shift,
              y: vertical ? (isActive ? 0 : shift) : 0,
              '--ag-gray': gray,
              '--ag-dim': isActive ? 0 : 0.35,
              duration: dur,
              ease
            },
            0
          );
        }

        if (showLabels && text) {
          if (isActive) {
            tl.to(text, { opacity: 1, duration: dur, ease }, 0);
            if (collapsedText) tl.to(collapsedText, { opacity: 0, duration: dur * 0.4, ease }, 0);
          } else {
            tl.to(text, { opacity: 0, duration: dur * 0.6, ease }, 0);
            if (collapsedText) tl.to(collapsedText, { opacity: 1, duration: dur, ease }, 0);
          }
        }
      });

      tlRef.current = tl;
    },
    [
      active,
      count,
      expandRatio,
      duration,
      ease,
      vertical,
      tilt,
      parallax,
      grayscale,
      showLabels,
      prefersReduced
    ]
    // eslint-disable-next-line react-hooks/exhaustive-deps
  );

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      const total = vertical ? rect.height : rect.width;
      const usable = Math.max(total - gap * (count - 1), 120);
      
      const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
      const effectiveRatio = isMobile ? Math.max(0.65, expandRatio) : expandRatio;
      
      const size = Math.max(140, usable * Math.min(Math.max(effectiveRatio, 0.2), 0.9) * 1.0);
      mediaSizeRef.current = size;
      el.style.setProperty('--ag-media-size', `${size}px`);
      applyLayout(!firstRunRef.current);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [applyLayout, gap, count, expandRatio, vertical]);

  useEffect(() => {
    applyLayout(!firstRunRef.current);
    firstRunRef.current = false;
  }, [applyLayout]);

  useEffect(
    () => () => {
      tlRef.current?.kill();
    },
    []
  );

  const handleEnter = (i: number) => {
    if (trigger === 'hover') setActive(i);
  };

  const handleClick = (i: number, e: MouseEvent) => {
    if (i !== active) {
      e.preventDefault();
      setActive(i);
    }
  };

  const handleKeyDown = (i: number, e: KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((i + 1) % count);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i - 1 + count) % count);
    }
  };

  const use3d = tilt > 0;

  return (
    <div
      ref={rootRef}
      className={`flex ${vertical ? 'flex-col' : 'flex-row'} w-full max-w-full ${use3d ? '[perspective:1400px]' : ''} ${className}`}
      style={{ gap: `${gap}px`, height: vertical ? `${Math.round(height * 1.6)}px` : `${height}px` }}
      role="list"
      aria-label="Image accordion gallery"
    >
      {items.map((item, i) => {
        const isActive = i === active;
        return (
          <div
            key={i}
            ref={(el: HTMLElement | null) => {
              panelRefs.current[i] = el;
            }}
            className={`group relative grid grid-cols-1 grid-rows-1 min-w-0 min-h-0 flex-[1_1_0] cursor-pointer overflow-hidden bg-[#0a0713] no-underline outline-none [transform-origin:center] [box-shadow:0_10px_30px_-18px_rgba(0,0,0,0.8)] focus-visible:[box-shadow:0_0_0_2px_var(--ag-accent),0_10px_30px_-18px_rgba(0,0,0,0.8)] ${use3d ? '[transform-style:preserve-3d]' : ''}`}
            style={
              {
                borderRadius: `${radius}px`,
                '--ag-accent': accentColor,
                willChange: use3d ? 'flex-grow, transform' : 'flex-grow',
                zIndex: isActive ? 10 : 1
              } as CSSProperties
            }
            onClick={e => handleClick(i, e)}
            onMouseEnter={() => handleEnter(i)}
            onFocus={() => setActive(i)}
            onKeyDown={e => handleKeyDown(i, e)}
            role="listitem"
            tabIndex={0}
            aria-current={isActive ? 'true' : undefined}
            aria-label={item.label}
          >
            {/* Image + overlay layer (absolute, same as original) */}
            <span className="absolute inset-0 overflow-hidden [border-radius:inherit]">
              <span
                ref={(el: HTMLElement | null) => {
                  mediaRefs.current[i] = el;
                }}
                className="absolute top-1/2 left-1/2 [filter:grayscale(var(--ag-gray,1))]"
                style={{
                  width: vertical ? '100%' : 'var(--ag-media-size, 320px)',
                  height: vertical ? 'var(--ag-media-size, 320px)' : '100%',
                  willChange: 'transform, filter'
                }}
              >
                <Image
                  src={item.image}
                  alt={item.alt || item.label || ''}
                  draggable={false}
                  fill
                  quality={85}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className={`block select-none [-webkit-user-drag:none] object-cover ${item.imageClass || ''}`}
                />
              </span>
              <span
                className="pointer-events-none absolute inset-0"
                style={{ background: overlayBg }}
                aria-hidden="true"
              />
            </span>

            {showLabels && (
              <>
                {/* Active panel text (grid-stacked, bottom-aligned) */}
                <div
                  className="[grid-area:1/1] self-end z-[2] pointer-events-none p-4 sm:p-8"
                >
                  <div
                    ref={(el: HTMLElement | null) => {
                      textRefs.current[i] = el;
                    }}
                    className="flex flex-col min-w-0 opacity-0"
                  >
                    <span className="text-sm sm:text-xl font-semibold tracking-tight whitespace-nowrap truncate" style={{ color: textColor }}>
                      {item.label}
                    </span>
                    {item.alt && (
                      <span className="text-[10px] sm:text-sm text-white/70 font-medium mt-0.5 whitespace-nowrap truncate">
                        {item.alt}
                      </span>
                    )}
                    {item.link && !item.linkedin && !item.instagram && (
                      <a href={item.link} target="_blank" rel="noopener noreferrer" className="text-xs sm:text-sm text-white/60 font-medium mt-4 hover:text-white transition-colors cursor-pointer w-fit pointer-events-auto" onClick={e => e.stopPropagation()}>
                        Visit Profile
                      </a>
                    )}
                    {(item.linkedin || item.instagram) && (
                      <div className="flex items-center gap-2 sm:gap-2.5 mt-2 sm:mt-3 pointer-events-auto">
                        {item.linkedin && (
                          <a href={item.linkedin} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-[#0a66c2] transition-colors p-2 bg-black/40 hover:bg-black/60 rounded-full backdrop-blur-sm cursor-pointer" onClick={e => e.stopPropagation()}>
                            <LinkedinIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                          </a>
                        )}
                        {item.instagram && (
                          <a href={item.instagram} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-[#E1306C] transition-colors p-2 bg-black/40 hover:bg-black/60 rounded-full backdrop-blur-sm cursor-pointer" onClick={e => e.stopPropagation()}>
                            <InstagramIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Collapsed panel text (grid-stacked, center-bottom) */}
                <div
                  className="[grid-area:1/1] self-end justify-self-center z-[2] pointer-events-none pb-8 h-1/2 flex items-end justify-center"
                >
                  <span
                    ref={(el: HTMLElement | null) => {
                      collapsedTextRefs.current[i] = el;
                    }}
                    className="whitespace-nowrap text-[10px] sm:text-sm font-medium tracking-wide [writing-mode:vertical-rl] [transform:rotate(180deg)] opacity-100"
                    style={{ color: textColor }}
                  >
                    {item.label}
                  </span>
                </div>
              </>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default AccordionGallery;
