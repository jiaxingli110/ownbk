import { useEffect, useRef, useState } from "react";
import { Mesh, Program, Renderer, Triangle } from "ogl";
import "./LightRays.css";

const vertexShader = `
attribute vec2 position;
varying vec2 vUv;

void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`;

const fragmentShader = `
precision highp float;

uniform float iTime;
uniform vec2 iResolution;
uniform vec2 rayPos;
uniform vec2 rayDir;
uniform vec3 raysColor;
uniform float raysSpeed;
uniform float lightSpread;
uniform float rayLength;
uniform vec2 mousePos;
uniform float mouseInfluence;
uniform float noiseAmount;
uniform float distortion;

varying vec2 vUv;

float random(vec2 st) {
  return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
}

float rayStrength(vec2 source, vec2 referenceDirection, vec2 coord, float seed, float speed) {
  vec2 sourceToCoord = coord - source;
  float distanceToSource = length(sourceToCoord);
  vec2 direction = normalize(sourceToCoord);
  float angle = dot(direction, referenceDirection);
  angle += distortion * sin(iTime * 1.5 + distanceToSource * 0.008 + seed) * 0.18;

  float spread = pow(max(angle, 0.0), 1.0 / max(lightSpread, 0.001));
  float maxDistance = iResolution.x * rayLength;
  float falloff = clamp((maxDistance - distanceToSource) / maxDistance, 0.0, 1.0);
  float shimmer = 0.55 + 0.22 * sin(angle * seed + iTime * speed);
  return spread * falloff * shimmer;
}

void main() {
  vec2 coord = vec2(gl_FragCoord.x, iResolution.y - gl_FragCoord.y);
  vec2 mouseDirection = normalize(mousePos * iResolution - rayPos);
  vec2 direction = normalize(mix(rayDir, mouseDirection, mouseInfluence));

  float firstRay = rayStrength(rayPos, direction, coord, 34.2, raysSpeed * 1.3);
  float secondRay = rayStrength(rayPos, direction, coord, 19.7, raysSpeed * 0.85);
  float strength = firstRay * 0.46 + secondRay * 0.34;
  float grain = mix(1.0, random(coord * 0.012 + iTime * 0.08), noiseAmount);
  float edgeFade = smoothstep(0.0, 0.16, vUv.x) * (1.0 - smoothstep(0.84, 1.0, vUv.x));

  vec3 color = raysColor * strength * grain * edgeFade;
  gl_FragColor = vec4(color, clamp(strength * 0.72, 0.0, 0.72));
}`;

function hexToRgb(hex) {
  const match = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return match
    ? [parseInt(match[1], 16) / 255, parseInt(match[2], 16) / 255, parseInt(match[3], 16) / 255]
    : [1, 1, 1];
}

function getPlacement(origin, width, height) {
  const outside = 0.16;
  const placements = {
    "top-left": { anchor: [0, -outside * height], direction: [0, 1] },
    "top-right": { anchor: [width, -outside * height], direction: [0, 1] },
    left: { anchor: [-outside * width, height * 0.5], direction: [1, 0] },
    right: { anchor: [(1 + outside) * width, height * 0.5], direction: [-1, 0] },
    "bottom-center": { anchor: [width * 0.5, (1 + outside) * height], direction: [0, -1] },
  };

  return placements[origin] ?? {
    anchor: [width * 0.5, -outside * height],
    direction: [0, 1],
  };
}

export default function LightRays({
  raysOrigin = "top-center",
  raysColor = "#ffffff",
  raysSpeed = 0.35,
  lightSpread = 0.82,
  rayLength = 1.6,
  followMouse = true,
  mouseInfluence = 0.08,
  noiseAmount = 0.08,
  distortion = 0.035,
  className = "",
}) {
  const containerRef = useRef(null);
  const mouseRef = useRef({ x: 0.5, y: 0.28 });
  const smoothMouseRef = useRef({ x: 0.5, y: 0.28 });
  const [isPageActive, setIsPageActive] = useState(() => document.visibilityState === "visible");

  useEffect(() => {
    const handleVisibilityChange = () => setIsPageActive(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !isPageActive) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobileViewport = window.matchMedia("(max-width: 720px)").matches;
    const frameInterval = 1000 / (mobileViewport ? 24 : 30);
    let renderer;
    let animationFrame;
    let canvas;
    let previousFrameTime = 0;

    try {
      renderer = new Renderer({
        alpha: true,
        dpr: Math.min(window.devicePixelRatio, mobileViewport ? 1 : 1.25),
      });
      const gl = renderer.gl;
      canvas = gl.canvas;
      canvas.setAttribute("aria-hidden", "true");
      container.replaceChildren(canvas);

      const uniforms = {
        iTime: { value: 0 },
        iResolution: { value: [1, 1] },
        rayPos: { value: [0, 0] },
        rayDir: { value: [0, 1] },
        raysColor: { value: hexToRgb(raysColor) },
        raysSpeed: { value: reducedMotion ? 0 : raysSpeed },
        lightSpread: { value: lightSpread },
        rayLength: { value: rayLength },
        mousePos: { value: [0.5, 0.28] },
        mouseInfluence: { value: reducedMotion ? 0 : mouseInfluence },
        noiseAmount: { value: noiseAmount },
        distortion: { value: reducedMotion ? 0 : distortion },
      };
      const geometry = new Triangle(gl);
      const program = new Program(gl, { vertex: vertexShader, fragment: fragmentShader, uniforms });
      const mesh = new Mesh(gl, { geometry, program });

      const resize = () => {
        const width = container.clientWidth;
        const height = container.clientHeight;
        renderer.setSize(width, height);
        const pixelWidth = width * renderer.dpr;
        const pixelHeight = height * renderer.dpr;
        const placement = getPlacement(raysOrigin, pixelWidth, pixelHeight);
        uniforms.iResolution.value = [pixelWidth, pixelHeight];
        uniforms.rayPos.value = placement.anchor;
        uniforms.rayDir.value = placement.direction;
      };

      const render = (time) => {
        animationFrame = requestAnimationFrame(render);
        if (!reducedMotion && time - previousFrameTime < frameInterval) return;
        previousFrameTime = time;
        uniforms.iTime.value = reducedMotion ? 0 : time * 0.001;
        smoothMouseRef.current.x += (mouseRef.current.x - smoothMouseRef.current.x) * 0.06;
        smoothMouseRef.current.y += (mouseRef.current.y - smoothMouseRef.current.y) * 0.06;
        uniforms.mousePos.value = [smoothMouseRef.current.x, smoothMouseRef.current.y];
        renderer.render({ scene: mesh });
        if (reducedMotion) cancelAnimationFrame(animationFrame);
      };

      const handleMouseMove = (event) => {
        mouseRef.current = {
          x: event.clientX / window.innerWidth,
          y: event.clientY / window.innerHeight,
        };
      };

      const resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(container);
      if (followMouse && !reducedMotion) {
        window.addEventListener("pointermove", handleMouseMove, { passive: true });
      }
      resize();
      render(0);

      return () => {
        cancelAnimationFrame(animationFrame);
        resizeObserver.disconnect();
        window.removeEventListener("pointermove", handleMouseMove);
        const loseContext = gl.getExtension("WEBGL_lose_context");
        loseContext?.loseContext();
        canvas?.remove();
      };
    } catch (error) {
      console.warn("LightRays could not initialize WebGL.", error);
      container.replaceChildren();
      return undefined;
    }
  }, [
    distortion,
    followMouse,
    isPageActive,
    lightSpread,
    mouseInfluence,
    noiseAmount,
    rayLength,
    raysColor,
    raysOrigin,
    raysSpeed,
  ]);

  return (
    <div
      ref={containerRef}
      className={`light-rays-container ${className}`.trim()}
      aria-hidden="true"
    />
  );
}
