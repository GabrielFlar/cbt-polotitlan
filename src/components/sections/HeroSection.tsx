import { motion } from 'framer-motion';
import { ArrowRight, Bell, Compass, TreePine } from 'lucide-react';
import { heroContent } from '../../data/content';
import { CampusHeroShowcase } from '../hero/CampusHeroShowcase';

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative px-4 pt-28 pb-14 sm:px-6 sm:pt-34 sm:pb-20 lg:px-8 lg:pt-36 lg:pb-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* En móvil aparece primero la imagen institucional del plantel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2 lg:col-span-6"
          >
            <CampusHeroShowcase />
          </motion.div>

          {/* Propuesta de valor institucional */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 lg:order-1 lg:col-span-6"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-emerald-700 px-4 py-1.5 text-xs font-bold text-white shadow-md shadow-red-900/20 sm:text-sm">
              <TreePine className="h-4 w-4" aria-hidden="true" />
              <span>{heroContent.seasonalGreeting}</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-[#0F274A] sm:text-5xl lg:text-[3.2rem] lg:leading-[1.12]">
              {heroContent.titleStart}
              <span className="bg-gradient-to-r from-[#0F3D91] via-[#1D4ED8] to-[#047857] bg-clip-text text-transparent">
                {heroContent.titleHighlight}
              </span>
              {heroContent.titleEnd}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg">
              {heroContent.subtitle}
            </p>

            {/* Botones de acción principales */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={heroContent.primaryCta.href}
                className="neu-btn-primary inline-flex items-center gap-2.5 rounded-2xl px-6 py-3.5 text-sm font-bold sm:text-base"
              >
                <Compass className="h-4.5 w-4.5" aria-hidden="true" />
                <span>{heroContent.primaryCta.label}</span>
                <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
              </a>

              <a
                href={heroContent.secondaryCta.href}
                className="neu-pill inline-flex items-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-bold text-[#0F274A] sm:text-base"
              >
                <Bell className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                <span>{heroContent.secondaryCta.label}</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Franja inferior de indicadores clave con acento institucional */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 grid gap-5 sm:grid-cols-3 lg:mt-18"
        >
          {heroContent.metrics.map((metric, idx) => (
            <div
              key={metric.id}
              className="neu-card neu-card-hover relative overflow-hidden rounded-3xl p-5 sm:p-6"
            >
              <span
                aria-hidden="true"
                className={`mb-3 block h-1.5 w-12 rounded-full ${
                  idx % 2 === 0
                    ? 'bg-gradient-to-r from-[#0F3D91] to-[#1D4ED8]'
                    : 'bg-gradient-to-r from-[#047857] to-[#10B981]'
                }`}
              />
              <p className="text-xs font-bold tracking-wider text-emerald-700 uppercase">
                {metric.label}
              </p>
              <p className="mt-1.5 text-lg font-extrabold text-[#0F274A]">
                {metric.value}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {metric.detail}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
