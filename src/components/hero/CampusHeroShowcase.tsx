import { motion } from 'framer-motion';
import { Cpu, GraduationCap, ShieldCheck } from 'lucide-react';

/**
 * Composición principal del Hero:
 * Inicia con la fotografía real de la entrada del CBT Polotitlán
 * dentro de un marco 3D Soft UI institucional, con la mascota Lobos CBT
 * en PNG transparente vestida con el uniforme/sudadera del plantel
 * sobrepuesta en primer plano invitando al visitante.
 */
export function CampusHeroShowcase() {
  return (
    <div className="relative mx-auto w-full max-w-[35rem] pt-2 pb-6 sm:pb-8">
      {/* Halo institucional azul rey + verde esmeralda detrás de la tarjeta */}
      <div
        aria-hidden="true"
        className="absolute -inset-3 rounded-[2.5rem] bg-gradient-to-tr from-[#0F3D91]/25 via-emerald-500/18 to-blue-400/20 blur-2xl"
      />

      {/* Marco principal Soft UI con borde institucional */}
      <div className="neu-card relative rounded-[2rem] p-2.5 sm:p-3.5">
        <div className="relative overflow-hidden rounded-[1.5rem] border-2 border-[#0F3D91]/20 bg-[#0B2559]">
          <div className="relative aspect-[4/3] w-full overflow-hidden">
            <img
              src={`${import.meta.env.BASE_URL}images/entradacbt.png`}
              alt="Entrada principal del Centro de Bachillerato Tecnológico Polotitlán"
              fetchPriority="high"
              className="h-full w-full object-cover"
            />
            {/* Gradiente inferior sutil para integrar el primer plano */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B2559]/45 via-transparent to-transparent"
            />
          </div>
        </div>

        {/* Mascota Lobos CBT en PNG transparente sobrepuesta invitando al plantel */}
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute -right-3 -bottom-6 z-20 w-[44%] max-w-[15.5rem] sm:-right-6 sm:-bottom-8 sm:w-[43%]"
        >
          <motion.img
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            src={`${import.meta.env.BASE_URL}images/mascota-lobos-cbt.png`}
            alt="Mascota Lobos CBT con sudadera institucional dando la bienvenida"
            className="h-auto w-full object-contain drop-shadow-[0_18px_24px_rgba(11,37,89,0.42)] will-change-transform"
          />
        </motion.div>

        {/* Tarjeta flotante superior izquierda */}
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
          className="neu-navbar absolute -top-3 left-3 z-20 flex items-center gap-2.5 rounded-2xl px-3.5 py-2 sm:left-5"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F3D91] to-[#1D4ED8] text-white shadow-md shadow-blue-900/25">
            <Cpu className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-extrabold text-[#0F274A]">Informática y CAD</p>
            <p className="text-[11px] font-semibold text-emerald-700">Carreras técnicas</p>
          </div>
        </motion.div>

        {/* Tarjeta flotante inferior izquierda */}
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          className="neu-navbar absolute -bottom-4 left-3 z-20 flex items-center gap-2 rounded-2xl px-3.5 py-2 sm:left-5"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-gradient-to-br from-[#047857] to-[#10B981] text-white">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-extrabold text-[#0F274A]">Lobos CBT</p>
            <p className="text-[10px] font-bold text-slate-600">Orgullo estudiantil</p>
          </div>
        </motion.div>

        {/* Tarjeta flotante superior derecha */}
        <motion.div
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
          className="neu-navbar absolute top-4 right-3 z-20 hidden items-center gap-2 rounded-2xl px-3 py-1.5 sm:flex"
        >
          <GraduationCap className="h-4 w-4 text-emerald-700" aria-hidden="true" />
          <span className="text-xs font-bold text-[#0F274A]">Desde 2001</span>
        </motion.div>
      </div>
    </div>
  );
}
