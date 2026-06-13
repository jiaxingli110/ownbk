import "./BorderGlow.css";

function BorderGlow() {
  return (
    <span className="border-glow" aria-hidden="true">
      <span className="border-glow-edge" />
      <span className="border-glow-halo" />
    </span>
  );
}

export default BorderGlow;
