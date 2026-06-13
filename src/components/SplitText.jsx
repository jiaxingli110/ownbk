import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText as GSAPSplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, GSAPSplitText, useGSAP);

function SplitText({
  text = "",
  className = "",
  delay = 50,
  duration = 1.25,
  ease = "power3.out",
  splitType = "chars",
  from = { opacity: 0, y: 40 },
  to = { opacity: 1, y: 0 },
  threshold = 0.1,
  rootMargin = "-100px",
  textAlign = "left",
  tag = "p",
  startDelay = 0,
  triggerOnView = true,
  maskOverflow = true,
  onLetterAnimationComplete,
  ...rest
}) {
  const elementRef = useRef(null);
  const completedRef = useRef(false);
  const callbackRef = useRef(onLetterAnimationComplete);
  const [fontsLoaded, setFontsLoaded] = useState(document.fonts.status === "loaded");

  useEffect(() => {
    callbackRef.current = onLetterAnimationComplete;
  }, [onLetterAnimationComplete]);

  useEffect(() => {
    if (fontsLoaded) return undefined;
    let active = true;
    document.fonts.ready.then(() => {
      if (active) setFontsLoaded(true);
    });
    return () => {
      active = false;
    };
  }, [fontsLoaded]);

  useGSAP(
    () => {
      const element = elementRef.current;
      if (!element || !text || !fontsLoaded || completedRef.current) return undefined;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        completedRef.current = true;
        return undefined;
      }

      let targets = [];
      const split = new GSAPSplitText(element, {
        autoSplit: splitType === "lines",
        charsClass: "split-char",
        linesClass: "split-line",
        reduceWhiteSpace: false,
        smartWrap: maskOverflow,
        type: splitType,
        wordsClass: "split-word",
        onSplit(instance) {
          if (splitType.includes("chars") && instance.chars.length) targets = instance.chars;
          if (!targets.length && splitType.includes("words")) targets = instance.words;
          if (!targets.length && splitType.includes("lines")) targets = instance.lines;

          const startPercent = (1 - threshold) * 100;
          const margin = Number.parseFloat(rootMargin) || 0;
          const start = `top ${startPercent}%${margin < 0 ? `-=${Math.abs(margin)}px` : `+=${margin}px`}`;
          const tween = gsap.fromTo(targets, { ...from }, {
            ...to,
            delay: startDelay,
            duration,
            ease,
            force3D: true,
            stagger: delay / 1000,
            onComplete: () => {
              gsap.set(targets, { clearProps: "filter,willChange" });
              completedRef.current = true;
              callbackRef.current?.();
            },
            ...(triggerOnView
              ? {
                  scrollTrigger: {
                    anticipatePin: 0.4,
                    fastScrollEnd: true,
                    once: true,
                    start,
                    trigger: element,
                  },
                }
              : {}),
          });
          return tween;
        },
      });

      return () => {
        ScrollTrigger.getAll().forEach((trigger) => {
          if (trigger.trigger === element) trigger.kill();
        });
        split.revert();
      };
    },
    {
      dependencies: [
        text,
        delay,
        duration,
        ease,
        splitType,
        threshold,
        rootMargin,
        startDelay,
        triggerOnView,
        maskOverflow,
        fontsLoaded,
      ],
      scope: elementRef,
    },
  );

  const Tag = tag || "p";

  return (
    <Tag
      className={`split-parent ${className}`.trim()}
      ref={elementRef}
      style={{ overflow: maskOverflow ? "hidden" : "visible", textAlign, wordWrap: "break-word" }}
      {...rest}
    >
      {text}
    </Tag>
  );
}

export default SplitText;
