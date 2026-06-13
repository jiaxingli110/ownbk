import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import "./TextDock.css";

const spring = { mass: 0.12, stiffness: 190, damping: 18 };

function TextDockItem({ href, label, mouseX, distance, coarsePointer }) {
  const itemRef = useRef(null);
  const pointerDistance = useTransform(mouseX, (value) => {
    const rect = itemRef.current?.getBoundingClientRect();
    if (!rect) return distance;
    return value - (rect.left + rect.width / 2);
  });
  const scale = useSpring(
    useTransform(pointerDistance, [-distance, 0, distance], [1, 1.28, 1]),
    spring,
  );
  const y = useSpring(
    useTransform(pointerDistance, [-distance, 0, distance], [0, -7, 0]),
    spring,
  );
  const marginInline = useSpring(
    useTransform(pointerDistance, [-distance, 0, distance], [0, 8, 0]),
    spring,
  );

  return (
    <motion.a
      ref={itemRef}
      className="text-dock-item"
      href={href}
      style={coarsePointer ? undefined : { marginInline, scale, y }}
    >
      {label}
    </motion.a>
  );
}

export default function TextDock({ items, ariaLabel = "Main navigation", distance = 120 }) {
  const mouseX = useMotionValue(Infinity);
  const [coarsePointer, setCoarsePointer] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(pointer: coarse)");
    const updatePointerMode = () => setCoarsePointer(query.matches);
    updatePointerMode();
    query.addEventListener("change", updatePointerMode);
    return () => query.removeEventListener("change", updatePointerMode);
  }, []);

  return (
    <nav
      className="text-dock"
      aria-label={ariaLabel}
      onPointerMove={(event) => {
        if (!coarsePointer) mouseX.set(event.clientX);
      }}
      onPointerLeave={() => mouseX.set(Infinity)}
    >
      {items.map((item) => (
        <TextDockItem
          href={item.href}
          label={item.label}
          mouseX={mouseX}
          distance={distance}
          coarsePointer={coarsePointer}
          key={item.href}
        />
      ))}
    </nav>
  );
}
