import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import "./OpeningOverlay.css";

const SESSION_KEY = "portfolio-opening-complete-v2";

function shouldPlayOpening() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (["localhost", "127.0.0.1"].includes(window.location.hostname)) return true;

  try {
    return sessionStorage.getItem(SESSION_KEY) !== "true";
  } catch {
    return true;
  }
}

function markOpeningComplete() {
  try {
    sessionStorage.setItem(SESSION_KEY, "true");
  } catch {
    // Storage can be unavailable in privacy-focused browsing modes.
  }
}

function OpeningOverlay() {
  const overlayRef = useRef(null);
  const [isVisible, setIsVisible] = useState(shouldPlayOpening);
  const isMobile = window.matchMedia("(max-width: 620px)").matches;

  useGSAP(
    () => {
      if (!isVisible) return undefined;

      const previousOverflow = document.body.style.overflow;
      const heroSection = document.querySelector(".hero-section");
      const heroVideo = document.querySelector(".hero-video");
      const heroKicker = document.querySelector(".hero-heading-wrap .mono-line");
      const heroSide = document.querySelector(".hero-side");
      const navigation = document.querySelector(".site-header");
      document.body.style.overflow = "hidden";

      gsap.set(heroSection, { clipPath: "inset(50% 0 50% 0)", force3D: true });
      gsap.set(heroVideo, { force3D: true, scale: isMobile ? 1.025 : 1.04 });
      gsap.set([heroKicker, heroSide, navigation], { autoAlpha: 0, y: isMobile ? 18 : 30 });

      const timeline = gsap.timeline({
        defaults: { ease: "power4.out", force3D: true },
        paused: true,
        onComplete: () => {
          gsap.set(heroSection, { clearProps: "clipPath,transform" });
          gsap.set(heroVideo, { clearProps: "transform" });
          document.body.style.overflow = previousOverflow;
          markOpeningComplete();
          setIsVisible(false);
        },
      });

      timeline
        .fromTo(
          ".opening-seam",
          { scaleX: 0 },
          { duration: isMobile ? 0.5 : 0.42, ease: "power2.inOut", scaleX: 1 },
          0.08,
        )
        .to(
          ".opening-status",
          { autoAlpha: 0, duration: isMobile ? 0.36 : 0.28, y: -8 },
          isMobile ? 0.3 : 0.24,
        )
        .to(
          heroSection,
          { clipPath: "inset(0% 0 0% 0)", duration: isMobile ? 1.35 : 1.5, ease: "power3.inOut" },
          isMobile ? 0.38 : 0.3,
        )
        .to(
          ".opening-curtain-top",
          { duration: isMobile ? 1.35 : 1.5, ease: "power3.inOut", yPercent: -102 },
          isMobile ? 0.38 : 0.3,
        )
        .to(
          ".opening-curtain-bottom",
          { duration: isMobile ? 1.35 : 1.5, ease: "power3.inOut", yPercent: 102 },
          isMobile ? 0.38 : 0.3,
        )
        .to(
          ".opening-seam",
          { autoAlpha: 0, duration: isMobile ? 0.22 : 0.18, ease: "power2.out", scaleX: 0.92 },
          isMobile ? 0.38 : 0.3,
        )
        .to(
          heroVideo,
          { duration: isMobile ? 1.35 : 1.5, ease: "power2.out", scale: 1 },
          isMobile ? 0.38 : 0.3,
        )
        .to(heroKicker, { autoAlpha: 1, duration: 0.62, y: 0 }, isMobile ? 1.02 : 0.96)
        .to(heroSide, { autoAlpha: 1, duration: 0.72, y: 0 }, isMobile ? 1.14 : 1.1)
        .to(navigation, { autoAlpha: 1, duration: 0.62, y: 0 }, isMobile ? 1.28 : 1.26)
        .to(
          overlayRef.current,
          { autoAlpha: 0, duration: isMobile ? 0.18 : 0.16, ease: "power2.out" },
          isMobile ? 1.82 : 1.86,
        );

      let hasStarted = false;
      const startOpening = () => {
        if (hasStarted) return;
        hasStarted = true;
        heroVideo?.removeEventListener("canplay", startOpening);
        timeline.play(0);
      };
      const startTimeout = window.setTimeout(startOpening, 1200);

      if (!heroVideo || heroVideo.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) {
        requestAnimationFrame(startOpening);
      } else {
        heroVideo.addEventListener("canplay", startOpening, { once: true });
        heroVideo.play().catch(() => {});
      }

      return () => {
        window.clearTimeout(startTimeout);
        heroVideo?.removeEventListener("canplay", startOpening);
        document.body.style.overflow = previousOverflow;
      };
    },
    { dependencies: [isVisible, isMobile], revertOnUpdate: true },
  );

  if (!isVisible) return null;

  return (
    <div
      className="opening-overlay"
      ref={overlayRef}
      aria-hidden="true"
    >
      <div className="opening-status">SYSTEM / PORTFOLIO INITIALIZING</div>
      <div className="opening-curtain opening-curtain-top" />
      <div className="opening-curtain opening-curtain-bottom" />
      <div className="opening-seam" />
    </div>
  );
}

export default OpeningOverlay;
