import { motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";

const buildKeyframes = (from, steps) => {
  const keys = new Set([...Object.keys(from), ...steps.flatMap((step) => Object.keys(step))]);
  const keyframes = {};

  keys.forEach((key) => {
    keyframes[key] = [from[key], ...steps.map((step) => step[key])];
  });

  return keyframes;
};

function BlurText({
  text = "",
  delay = 200,
  className = "",
  animateBy = "words",
  direction = "top",
  threshold = 0.1,
  rootMargin = "0px",
  animationFrom,
  animationTo,
  easing = (value) => value,
  onAnimationComplete,
  onMouseEnter,
  stepDuration = 0.35,
  tag = "p",
  trigger = "view",
  ...rest
}) {
  const elements = animateBy === "words" ? text.split(" ") : text.split("");
  const [inView, setInView] = useState(false);
  const [animationCycle, setAnimationCycle] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const ref = useRef(null);
  const Tag = tag;

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReduceMotion(mediaQuery.matches);
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (!ref.current || reduceMotion || trigger === "hover") return undefined;

    const element = ref.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(element);
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [reduceMotion, rootMargin, threshold, trigger]);

  const defaultFrom = useMemo(
    () => ({ filter: "blur(10px)", opacity: 0, y: direction === "top" ? -50 : 50 }),
    [direction],
  );
  const defaultTo = useMemo(
    () => [
      { filter: "blur(5px)", opacity: 0.5, y: direction === "top" ? 5 : -5 },
      { filter: "blur(0px)", opacity: 1, y: 0 },
    ],
    [direction],
  );

  const fromSnapshot = animationFrom ?? defaultFrom;
  const toSnapshots = animationTo ?? defaultTo;
  const finalSnapshot = toSnapshots.at(-1) ?? fromSnapshot;
  const stepCount = toSnapshots.length + 1;
  const totalDuration = stepDuration * (stepCount - 1);
  const times = Array.from({ length: stepCount }, (_, index) => index / (stepCount - 1));
  const hoverTriggered = trigger === "hover" && animationCycle > 0;
  const shouldAnimate = trigger === "hover" ? hoverTriggered : inView;
  const initialSnapshot = trigger === "hover" && !hoverTriggered ? finalSnapshot : fromSnapshot;

  const handleMouseEnter = (event) => {
    onMouseEnter?.(event);
    if (!reduceMotion && trigger === "hover") setAnimationCycle((cycle) => cycle + 1);
  };

  return (
    <Tag ref={ref} className={className} onMouseEnter={handleMouseEnter} {...rest}>
      {elements.map((segment, index) => (
        <motion.span
          className="blur-text-segment"
          key={`${segment}-${index}-${animationCycle}`}
          initial={reduceMotion ? false : initialSnapshot}
          animate={reduceMotion ? finalSnapshot : shouldAnimate ? buildKeyframes(fromSnapshot, toSnapshots) : finalSnapshot}
          transition={{ duration: totalDuration, times, delay: (index * delay) / 1000, ease: easing }}
          onAnimationComplete={index === elements.length - 1 ? onAnimationComplete : undefined}
        >
          {segment === " " ? "\u00A0" : segment}
          {animateBy === "words" && index < elements.length - 1 ? "\u00A0" : null}
        </motion.span>
      ))}
    </Tag>
  );
}

export default BlurText;
