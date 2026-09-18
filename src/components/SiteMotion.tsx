import { useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SiteMotion = () => {
  useLayoutEffect(() => {
    const media = gsap.matchMedia();

    const context = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
          const direction = element.dataset.reveal;
          const fromX = direction === "left" ? -48 : direction === "right" ? 48 : 0;
          const fromScale = direction === "scale" ? 0.94 : 1;

          gsap.fromTo(
            element,
            { autoAlpha: 0, x: fromX, y: direction === "left" || direction === "right" ? 0 : 34, scale: fromScale, filter: "blur(7px)" },
            {
              autoAlpha: 1,
              x: 0,
              y: 0,
              scale: 1,
              filter: "blur(0px)",
              duration: 0.85,
              ease: "power3.out",
              scrollTrigger: { trigger: element, start: "top 86%", once: true },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((group) => {
          const children = Array.from(group.children);
          if (!children.length) return;

          gsap.fromTo(
            children,
            { autoAlpha: 0, y: 36, scale: 0.98 },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 0.72,
              stagger: 0.1,
              ease: "power3.out",
              scrollTrigger: { trigger: group, start: "top 84%", once: true },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-parallax-image]").forEach((image) => {
          gsap.fromTo(
            image,
            { yPercent: -4, scale: 1.07 },
            {
              yPercent: 5,
              scale: 1.02,
              ease: "none",
              scrollTrigger: { trigger: image, start: "top bottom", end: "bottom top", scrub: 0.8 },
            },
          );
        });
      });

      ScrollTrigger.refresh();
      return () => context.revert();
  }, []);

  return null;
};

export default SiteMotion;
