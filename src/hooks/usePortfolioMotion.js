import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true, limitCallbacks: true });

function usePortfolioMotion(rootRef) {
  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

      const context = gsap.context(() => {
        const sections = gsap.utils.toArray("[data-motion-section]", root);

        sections.forEach((section) => {
          const title = section.querySelector("[data-motion-title]");
          const titleTargets = title?.matches("h2") ? [title] : title ? Array.from(title.children) : [];
          const labels = gsap.utils.toArray("[data-motion-label]", section);
          const items = gsap.utils.toArray("[data-motion-item]", section);
          const timeline = gsap.timeline({ paused: true });

          if (titleTargets.length) {
            timeline.from(titleTargets, {
              autoAlpha: 0,
              duration: 1.35,
              ease: "expo.out",
              scaleX: 0.82,
              stagger: 0.08,
              transformOrigin: "left center",
              yPercent: 115,
            });
          }

          if (labels.length) {
            timeline.from(labels, { autoAlpha: 0, duration: 0.72, stagger: 0.1, y: 28 }, "-=0.78");
          }

          if (items.length) {
            timeline.from(
              items,
              {
                autoAlpha: 0,
                duration: 1,
                ease: "power4.out",
                stagger: 0.14,
                y: 74,
              },
              "-=0.45",
            );
          }

          ScrollTrigger.create({
            animation: timeline,
            once: true,
            start: "top 78%",
            trigger: section,
          });
        });

        gsap.utils.toArray("[data-motion-media]", root).forEach((media) => {
          const visual = media.querySelector("img, video") || media;
          const reveal = gsap.timeline({ paused: true });

          reveal
            .fromTo(
              media,
              { clipPath: "inset(0 0 100% 0)" },
              { clipPath: "inset(0 0 0% 0)", duration: 1.25, ease: "power2.inOut" },
            )
            .fromTo(visual, { yPercent: -6, scale: 1.035 }, { duration: 1.35, ease: "power2.inOut", scale: 1, yPercent: 0 }, 0);

          ScrollTrigger.create({
            animation: reveal,
            once: true,
            start: "top 86%",
            trigger: media,
          });
        });
      }, root);

      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh, { once: true });

      return () => {
        window.removeEventListener("load", refresh);
        context.revert();
      };
    },
    { scope: rootRef },
  );
}

export default usePortfolioMotion;
