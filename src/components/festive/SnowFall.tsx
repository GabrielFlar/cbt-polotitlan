/**
 * Nieve ligera decorativa (solo CSS, sin JS por frame).
 * Se desactiva automáticamente con prefers-reduced-motion.
 */
const FLAKES = Array.from({ length: 26 }, (_, i) => {
  const seed = (i * 9301 + 49297) % 233280;
  const r = (n: number) => ((seed * (n + 3)) % 1000) / 1000;
  return {
    id: i,
    left: `${Math.round(r(1) * 100)}%`,
    size: 4 + Math.round(r(2) * 6),
    duration: 11 + Math.round(r(3) * 12),
    delay: -Math.round(r(4) * 20),
    drift: Math.round((r(5) - 0.5) * 80),
    opacity: 0.45 + r(6) * 0.45,
  };
});

export function SnowFall() {
  return (
    <div
      aria-hidden="true"
      className="snowfall pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {FLAKES.map((f) => (
        <span
          key={f.id}
          className="snowflake"
          style={{
            left: f.left,
            width: f.size,
            height: f.size,
            opacity: f.opacity,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
            ['--drift' as string]: `${f.drift}px`,
          }}
        />
      ))}
    </div>
  );
}
