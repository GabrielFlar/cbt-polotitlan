import { motion } from 'framer-motion';

interface AnimatedSoccerMascotProps {
  src: string;
  alt: string;
}

/**
 * Animación continua a 60fps de la mascota Lobos CBT haciendo dominadas:
 * sincroniza el rebote parabólico y giro del balón con el impulso del cuerpo
 * sobre la rodilla levantada.
 */
export function AnimatedSoccerMascot({ src, alt }: AnimatedSoccerMascotProps) {
  return (
    <div className="relative mx-auto flex h-56 w-56 items-end justify-center select-none sm:h-64 sm:w-64">
      {/* Sombra dinámica en el suelo */}
      <motion.div
        aria-hidden="true"
        animate={{
          scaleX: [1, 0.88, 1, 0.9, 1],
          opacity: [0.42, 0.28, 0.42, 0.3, 0.42],
        }}
        transition={{ duration: 1.15, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-1.5 h-3.5 w-28 rounded-full bg-slate-950/55 blur-sm"
      />

      {/* Mascota con impulso rítmico de golpeo y gorro navideño */}
      <motion.div
        animate={{
          y: [0, -7, 0, -5, 0],
          rotate: [0, -1.6, 0.6, -1.2, 0],
        }}
        transition={{ duration: 1.15, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-10 h-full w-full will-change-transform"
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-contain drop-shadow-[0_14px_20px_rgba(0,0,0,0.42)]"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 100 90"
          className="absolute top-[0%] left-[39%] w-[21%] -rotate-[10deg] drop-shadow-[0_3px_4px_rgba(0,0,0,0.35)]"
        >
          <path d="M10 74 C14 30 40 6 72 12 C62 22 66 40 90 70 Z" fill="#DC2626" />
          <path d="M10 74 C14 30 40 6 72 12 C56 18 36 36 30 74 Z" fill="#EF4444" opacity="0.55" />
          <rect x="4" y="66" width="92" height="16" rx="8" fill="#F8FAFC" />
          <circle cx="74" cy="13" r="8" fill="#F8FAFC" />
        </svg>
      </motion.div>

      {/* Balón de fútbol rebotando y girando sobre la rodilla levantada */}
      <motion.div
        aria-hidden="true"
        animate={{
          y: [-36, 0, -28, 0, -36],
          x: [0, 0, 1, 0, 0],
          scaleX: [1, 1.08, 1, 1.08, 1],
          scaleY: [1, 0.9, 1, 0.9, 1],
        }}
        transition={{
          duration: 1.15,
          repeat: Infinity,
          times: [0, 0.24, 0.5, 0.76, 1],
          ease: 'easeInOut',
        }}
        className="pointer-events-none absolute top-[36%] left-[27%] z-20 h-8 w-8 will-change-transform sm:h-9 sm:w-9"
      >
        <motion.svg
          viewBox="0 0 64 64"
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 2.3, repeat: Infinity, ease: 'linear' }}
          className="h-full w-full drop-shadow-[0_8px_12px_rgba(0,0,0,0.4)]"
        >
          <defs>
            <radialGradient id="ball_shade" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="68%" stopColor="#E2E8F0" />
              <stop offset="100%" stopColor="#94A3B8" />
            </radialGradient>
          </defs>
          <circle cx="32" cy="32" r="29" fill="url(#ball_shade)" stroke="#1E293B" strokeWidth="2.5" />
          {/* Pentágono central y parches */}
          <polygon points="32,20 43,28 39,40 25,40 21,28" fill="#1E293B" />
          <polygon points="32,4 40,11 35,16 29,16 24,11" fill="#1E293B" />
          <polygon points="56,22 59,33 50,36 47,26" fill="#1E293B" />
          <polygon points="8,22 17,26 14,36 5,33" fill="#1E293B" />
          <polygon points="48,54 39,58 37,48 45,45" fill="#1E293B" />
          <polygon points="16,54 19,45 27,48 25,58" fill="#1E293B" />
          <path
            d="M32 16V20M43 28L47 26M39 40L45 45M25 40L19 45M21 28L17 26"
            stroke="#334155"
            strokeWidth="2"
          />
        </motion.svg>
      </motion.div>
    </div>
  );
}
