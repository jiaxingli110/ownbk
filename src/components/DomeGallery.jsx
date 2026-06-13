import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./DomeGallery.css";

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

function buildTiles(images) {
  return images.map((source, index) => {
    const y = 1 - ((index + 0.5) / images.length) * 2;
    const latitude = Math.asin(y) * (180 / Math.PI);
    const longitude = ((index * GOLDEN_ANGLE * 180) / Math.PI) % 360;

    return {
      alt: `Lifestyle photo ${index + 1}`,
      latitude,
      longitude,
      source,
    };
  });
}

function DomeGallery({ images, className = "" }) {
  const sphereRef = useRef(null);
  const pointerRef = useRef(null);
  const rotationRef = useRef({ x: -7, y: 12 });
  const velocityRef = useRef({ x: 0, y: 0 });
  const inertiaRef = useRef(0);
  const draggedRef = useRef(false);
  const [activeImage, setActiveImage] = useState(null);
  const [mobilePointer, setMobilePointer] = useState(false);
  const tiles = useMemo(() => buildTiles(images), [images]);

  const renderRotation = useCallback(() => {
    if (!sphereRef.current) return;
    const { x, y } = rotationRef.current;
    sphereRef.current.style.transform = `translateZ(var(--dome-depth)) rotateX(${x}deg) rotateY(${y}deg)`;
  }, []);

  const stopInertia = useCallback(() => {
    if (inertiaRef.current) cancelAnimationFrame(inertiaRef.current);
    inertiaRef.current = 0;
  }, []);

  const startInertia = useCallback(() => {
    stopInertia();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tick = () => {
      velocityRef.current.x *= 0.94;
      velocityRef.current.y *= 0.94;
      rotationRef.current.x = Math.max(-58, Math.min(58, rotationRef.current.x + velocityRef.current.x));
      rotationRef.current.y += velocityRef.current.y;
      renderRotation();

      if (Math.abs(velocityRef.current.x) + Math.abs(velocityRef.current.y) > 0.015) {
        inertiaRef.current = requestAnimationFrame(tick);
      } else {
        inertiaRef.current = 0;
      }
    };

    inertiaRef.current = requestAnimationFrame(tick);
  }, [renderRotation, stopInertia]);

  useEffect(() => {
    renderRotation();
    return stopInertia;
  }, [renderRotation, stopInertia]);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 720px), (pointer: coarse)");
    const updatePointerMode = () => setMobilePointer(query.matches);
    updatePointerMode();
    query.addEventListener("change", updatePointerMode);
    return () => query.removeEventListener("change", updatePointerMode);
  }, []);

  useEffect(() => {
    if (!activeImage) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setActiveImage(null);
    };
    document.body.classList.add("dome-gallery-lock");
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.classList.remove("dome-gallery-lock");
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeImage]);

  const onPointerDown = (event) => {
    if (event.button !== 0) return;
    stopInertia();
    pointerRef.current = {
      id: event.pointerId,
      lastX: event.clientX,
      lastY: event.clientY,
      startX: event.clientX,
      startY: event.clientY,
    };
    draggedRef.current = false;
    velocityRef.current = { x: 0, y: 0 };
  };

  const onPointerMove = (event) => {
    const pointer = pointerRef.current;
    if (!pointer || pointer.id !== event.pointerId) return;

    const deltaX = event.clientX - pointer.lastX;
    const deltaY = event.clientY - pointer.lastY;
    if (!draggedRef.current && Math.hypot(event.clientX - pointer.startX, event.clientY - pointer.startY) > 7) {
      draggedRef.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }

    const dragScale = mobilePointer ? 0.62 : 1;
    rotationRef.current.x = Math.max(-58, Math.min(58, rotationRef.current.x - deltaY * 0.16 * dragScale));
    rotationRef.current.y += deltaX * 0.18 * dragScale;
    velocityRef.current = {
      x: -deltaY * 0.055 * dragScale,
      y: deltaX * 0.065 * dragScale,
    };
    pointer.lastX = event.clientX;
    pointer.lastY = event.clientY;
    renderRotation();
  };

  const onPointerUp = (event) => {
    if (!pointerRef.current || pointerRef.current.id !== event.pointerId) return;
    pointerRef.current = null;
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    startInertia();
  };

  const openTile = (tile) => {
    if (!draggedRef.current) setActiveImage(tile);
  };

  const onKeyDown = (event, tile) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setActiveImage(tile);
    }
  };

  const closeViewerFromBackdrop = (event) => {
    if (event.target !== event.currentTarget) return;
    setActiveImage(null);
  };

  const viewer = activeImage ? createPortal(
    <div
      className="dome-gallery-viewer"
      role="dialog"
      aria-modal="true"
      aria-label={activeImage.alt}
      onClick={closeViewerFromBackdrop}
    >
      <button className="dome-gallery-close" type="button" onClick={() => setActiveImage(null)} aria-label="Close enlarged photo">
        &times;
      </button>
      <img src={activeImage.source} alt={activeImage.alt} decoding="async" />
    </div>,
    document.body,
  ) : null;

  return (
    <>
      <div className={`dome-gallery ${className}`.trim()}>
        <div
          className={`dome-gallery-stage${mobilePointer ? " is-mobile-pointer" : ""}`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          <div className="dome-gallery-sphere" ref={sphereRef}>
            {tiles.map((tile, index) => (
              <div
                className="dome-gallery-tile"
                key={tile.source}
                style={{
                  "--tile-latitude": `${tile.latitude}deg`,
                  "--tile-longitude": `${tile.longitude}deg`,
                  "--tile-index": index,
                }}
              >
                <div
                  className="dome-gallery-image"
                  role="button"
                  tabIndex={0}
                  aria-label={`Open ${tile.alt}`}
                  onClick={() => openTile(tile)}
                  onKeyDown={(event) => onKeyDown(event, tile)}
                >
                  <img
                    src={tile.source}
                    alt={tile.alt}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="dome-gallery-vignette" aria-hidden="true" />
        </div>
      </div>
      {viewer}
    </>
  );
}

export default DomeGallery;
