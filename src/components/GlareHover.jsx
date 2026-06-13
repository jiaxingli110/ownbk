import "./GlareHover.css";
import BorderGlow from "./BorderGlow";

function toRgba(color, opacity) {
  const hex = color.replace("#", "");

  if (/^[0-9a-f]{6}$/i.test(hex)) {
    const red = Number.parseInt(hex.slice(0, 2), 16);
    const green = Number.parseInt(hex.slice(2, 4), 16);
    const blue = Number.parseInt(hex.slice(4, 6), 16);
    return `rgba(${red}, ${green}, ${blue}, ${opacity})`;
  }

  if (/^[0-9a-f]{3}$/i.test(hex)) {
    const red = Number.parseInt(hex[0] + hex[0], 16);
    const green = Number.parseInt(hex[1] + hex[1], 16);
    const blue = Number.parseInt(hex[2] + hex[2], 16);
    return `rgba(${red}, ${green}, ${blue}, ${opacity})`;
  }

  return color;
}

function GlareHover({
  as = "div",
  width = "100%",
  height = "auto",
  background = "transparent",
  borderRadius = "inherit",
  borderColor = "transparent",
  children,
  glareColor = "#ffffff",
  glareOpacity = 0.14,
  glareAngle = -30,
  glareSize = 280,
  transitionDuration = 1800,
  playOnce = false,
  className = "",
  style = {},
  ...rest
}) {
  const Component = as;
  const handlePointerMove = (event) => {
    if (event.pointerType === "touch") return;

    const element = event.currentTarget;
    const rect = element.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const edgeDistance = Math.min(x, y, rect.width - x, rect.height - y);
    const threshold = Math.min(72, Math.max(36, Math.min(rect.width, rect.height) * 0.18));
    const proximity = Math.max(0, Math.min(1, 1 - edgeDistance / threshold));
    const angle = Math.atan2(y - rect.height / 2, x - rect.width / 2) * (180 / Math.PI) + 90;

    element.style.setProperty("--edge-proximity", proximity.toFixed(3));
    element.style.setProperty("--cursor-angle", `${angle.toFixed(2)}deg`);
    rest.onPointerMove?.(event);
  };

  const handlePointerLeave = (event) => {
    event.currentTarget.style.setProperty("--edge-proximity", "0");
    rest.onPointerLeave?.(event);
  };

  const { onPointerMove: _onPointerMove, onPointerLeave: _onPointerLeave, ...elementProps } = rest;
  const variables = {
    "--gh-width": width,
    "--gh-height": height,
    "--gh-bg": background,
    "--gh-br": borderRadius,
    "--gh-angle": `${glareAngle}deg`,
    "--gh-duration": `${transitionDuration}ms`,
    "--gh-size": `${glareSize}%`,
    "--gh-rgba": toRgba(glareColor, glareOpacity),
    "--gh-border": borderColor,
  };

  return (
    <Component
      className={`glare-hover ${playOnce ? "glare-hover--play-once" : ""} ${className}`.trim()}
      style={{ ...variables, ...style }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      {...elementProps}
    >
      <BorderGlow />
      {children}
    </Component>
  );
}

export default GlareHover;
