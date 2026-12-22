interface SectionDividerProps {
  variant?: 'wave-soft' | 'organic-curve';
  flip?: boolean;
}

/**
 * Separador orgánico sutil entre secciones para crear transiciones suaves
 * manteniendo la continuidad del fondo gris-hielo (#EEF2F6).
 */
export function SectionDivider({
  variant = 'wave-soft',
  flip = false,
}: SectionDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative mx-auto w-full max-w-7xl overflow-hidden px-4 sm:px-6 lg:px-8 ${
        flip ? 'scale-y-[-1]' : ''
      }`}
    >
      {variant === 'wave-soft' ? (
        <svg
          viewBox="0 0 1200 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-10 w-full sm:h-14"
          preserveAspectRatio="none"
        >
          <path
            d="M0 32C220 4 420 60 640 32C860 4 1030 52 1200 28"
            stroke="url(#divider_line_grad)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient
              id="divider_line_grad"
              x1="0"
              y1="32"
              x2="1200"
              y2="32"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0" stopColor="#CBD5E1" stopOpacity="0" />
              <stop offset="0.25" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="0.5" stopColor="#94A3B8" stopOpacity="0.35" />
              <stop offset="0.75" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="1" stopColor="#CBD5E1" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      ) : (
        <svg
          viewBox="0 0 1200 56"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-9 w-full sm:h-12"
          preserveAspectRatio="none"
        >
          <path
            d="M0 28C300 54 900 2 1200 28"
            stroke="url(#divider_curve_grad)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient
              id="divider_curve_grad"
              x1="0"
              y1="28"
              x2="1200"
              y2="28"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0" stopColor="#94A3B8" stopOpacity="0" />
              <stop offset="0.5" stopColor="#94A3B8" stopOpacity="0.32" />
              <stop offset="1" stopColor="#94A3B8" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      )}
    </div>
  );
}
