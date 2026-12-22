import { motion } from 'framer-motion';

/**
 * Fondo orgánico con presencia cromática institucional marcada
 * (azul rey #0F3D91 y verde esmeralda #047857) sobre base azulada.
 */
export function OrganicBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Blob superior derecho — azul rey institucional */}
      <motion.div
        initial={{ opacity: 0.78, scale: 1 }}
        animate={{
          x: [0, 24, -12, 0],
          y: [0, -18, 12, 0],
          scale: [1, 1.05, 0.98, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -top-28 -right-24 h-[34rem] w-[34rem] rounded-full bg-gradient-to-br from-blue-700/32 via-blue-500/22 to-transparent blur-3xl will-change-transform md:h-[44rem] md:w-[44rem]"
      />

      {/* Blob medio izquierdo — verde esmeralda institucional */}
      <motion.div
        initial={{ opacity: 0.75, scale: 1 }}
        animate={{
          x: [0, -20, 14, 0],
          y: [0, 22, -10, 0],
          scale: [1, 0.97, 1.05, 1],
        }}
        transition={{
          duration: 26,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-[30%] -left-32 h-[32rem] w-[32rem] rounded-full bg-gradient-to-tr from-emerald-700/28 via-emerald-500/18 to-transparent blur-3xl will-change-transform md:h-[40rem] md:w-[40rem]"
      />

      {/* Blob inferior derecho — combinación azul / verde */}
      <motion.div
        initial={{ opacity: 0.7, scale: 1 }}
        animate={{
          x: [0, 18, -16, 0],
          y: [0, -16, 18, 0],
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -bottom-32 right-[6%] h-[30rem] w-[30rem] rounded-full bg-gradient-to-tl from-blue-800/28 via-emerald-600/20 to-transparent blur-3xl will-change-transform md:h-[38rem] md:w-[38rem]"
      />
    </div>
  );
}
