import React, { ReactNode, useLayoutEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type ScrollExpandProps = {
  src: string;
  alt?: string;
  title?: string;
  scrollHint?: string;
  children?: ReactNode;
  className?: string;
  id?: string;
  useWindowScroll?: boolean;
  startWidth?: number;
  startHeight?: number;
  startRadius?: number;
  endRadius?: number;
  mediaZoom?: number;
  scrollDistance?: number;
  holdDistance?: number;
  smoothing?: number;
  overlayScrim?: number;
  enabled?: boolean;
};

const ScrollExpand = ({
  src,
  alt = "",
  title,
  scrollHint = "Role para ampliar",
  children,
  className = "",
  id,
  useWindowScroll = true,
  startWidth = 42,
  startHeight = 58,
  startRadius = 24,
  endRadius = 0,
  mediaZoom = 1.35,
  scrollDistance = 1.2,
  holdDistance = 0.35,
  smoothing = 0.1,
  overlayScrim = 0.45,
  enabled = true,
}: ScrollExpandProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const frame = frameRef.current;
    const image = imageRef.current;
    const scrim = scrimRef.current;
    const content = contentRef.current;

    if (!section || !frame || !image || !scrim || !content) return;

    const isMobile = window.innerWidth < 768;
    const initialWidth = isMobile ? Math.max(startWidth, 84) : startWidth;
    const initialHeight = isMobile ? Math.max(startHeight, 52) : startHeight;

    const context = gsap.context(() => {
      gsap.set(frame, {
        width: `${initialWidth}vw`,
        height: `${initialHeight}vh`,
        borderRadius: startRadius,
      });
      gsap.set(image, { scale: mediaZoom });
      gsap.set(scrim, { opacity: 0.12 });
      gsap.set(content, { autoAlpha: 0, y: 36 });

      if (!enabled) {
        gsap.set(frame, { width: "100vw", height: "100vh", borderRadius: endRadius });
        gsap.set(image, { scale: 1 });
        gsap.set(scrim, { opacity: overlayScrim });
        gsap.set(content, { autoAlpha: 1, y: 0 });
        gsap.set([titleRef.current, hintRef.current], { autoAlpha: 0 });
        return;
      }

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${window.innerHeight * (scrollDistance + holdDistance)}`,
          scrub: smoothing,
          pin: useWindowScroll,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      timeline
        .to(frame, {
          width: "100vw",
          height: "100vh",
          borderRadius: endRadius,
          duration: scrollDistance,
          ease: "none",
        }, 0)
        .to(image, { scale: 1, duration: scrollDistance, ease: "none" }, 0)
        .to(scrim, { opacity: overlayScrim, duration: scrollDistance, ease: "none" }, 0)
        .to(titleRef.current, { autoAlpha: 0, y: -20, duration: 0.2 }, 0.08)
        .to(hintRef.current, { autoAlpha: 0, duration: 0.15 }, 0.04)
        .to(content, { autoAlpha: 1, y: 0, duration: 0.3, ease: "power2.out" }, Math.max(0.25, scrollDistance - 0.34))
        .to({}, { duration: holdDistance });
    }, section);

    ScrollTrigger.refresh();
    return () => context.revert();
  }, [enabled, endRadius, holdDistance, mediaZoom, overlayScrim, scrollDistance, smoothing, startHeight, startRadius, startWidth, useWindowScroll]);

  return (
    <section ref={sectionRef} id={id} className={`relative flex h-screen items-center justify-center overflow-hidden bg-[#090806] ${className}`}>
      <div className="gold-mesh-animated pointer-events-none absolute inset-0 opacity-35" />

      <div ref={frameRef} className="relative z-10 overflow-hidden border border-[#d4af37]/30 bg-black shadow-[0_30px_90px_rgba(0,0,0,0.55)] will-change-[width,height,border-radius]">
        <img ref={imageRef} src={src} alt={alt} className="absolute inset-0 h-full w-full object-cover will-change-transform" />
        <div ref={scrimRef} className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/20" />

        <div ref={titleRef} className="absolute inset-0 flex items-center justify-center p-6 text-center">
          {title && <h2 className="max-w-3xl text-3xl font-medium tracking-[-0.04em] text-white drop-shadow-xl sm:text-5xl">{title}</h2>}
        </div>

        <div ref={contentRef} className="absolute inset-0 flex items-end justify-center px-6 pb-14 text-center sm:px-10 sm:pb-20">
          <div className="max-w-3xl text-white">{children}</div>
        </div>
      </div>

      <div ref={hintRef} className="pointer-events-none absolute bottom-8 z-20 flex flex-col items-center gap-2 text-[0.68rem] font-medium uppercase tracking-[0.16em] text-[#ead28d]">
        <span>{scrollHint}</span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </div>
    </section>
  );
};

export default ScrollExpand;
