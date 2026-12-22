const COLORS = ['#EF4444', '#10B981', '#FBBF24', '#3B82F6'];

/**
 * Guirnalda de luces navideñas en el borde superior de la página.
 */
export function ChristmasLights() {
  const bulbs = Array.from({ length: 40 }, (_, i) => i);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-5 overflow-hidden"
    >
      <svg
        className="absolute top-0 left-0 h-3 w-full"
        viewBox="0 0 1000 12"
        preserveAspectRatio="none"
      >
        <path
          d="M0 2 Q 25 10 50 2 T 100 2 T 150 2 T 200 2 T 250 2 T 300 2 T 350 2 T 400 2 T 450 2 T 500 2 T 550 2 T 600 2 T 650 2 T 700 2 T 750 2 T 800 2 T 850 2 T 900 2 T 950 2 T 1000 2"
          fill="none"
          stroke="#064E3B"
          strokeWidth="1.5"
        />
      </svg>
      <div className="absolute inset-x-0 top-0 flex justify-between px-1">
        {bulbs.map((i) => (
          <span
            key={i}
            className="xmas-bulb"
            style={{
              background: COLORS[i % COLORS.length],
              color: COLORS[i % COLORS.length],
              animationDelay: `${(i % 6) * 0.35}s`,
              marginTop: i % 2 === 0 ? 4 : 7,
            }}
          />
        ))}
      </div>
    </div>
  );
}
