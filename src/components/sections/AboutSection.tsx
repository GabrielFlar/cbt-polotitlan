import { useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Building2,
  CheckCircle2,
  Compass,
  ExternalLink,
  Eye,
  HeartHandshake,
} from 'lucide-react';
import { aboutContent, type AboutPillarId } from '../../data/content';
import { AnimatedSoccerMascot } from '../brand/AnimatedSoccerMascot';

const PILLAR_ICONS: Record<AboutPillarId, typeof Compass> = {
  mision: Compass,
  vision: Eye,
  valores: HeartHandshake,
};

export function AboutSection() {
  const [selectedId, setSelectedId] = useState<AboutPillarId>('mision');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activePillar =
    aboutContent.pillars.find((p) => p.id === selectedId) ?? aboutContent.pillars[0];
  const ActiveIcon = PILLAR_ICONS[activePillar.id];

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const total = aboutContent.pillars.length;
    let nextIndex: number | null = null;

    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % total;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + total) % total;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = total - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      setSelectedId(aboutContent.pillars[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="nosotros"
      className="relative px-4 py-18 sm:px-6 sm:py-22 lg:px-8 lg:py-26"
    >
      <div className="mx-auto max-w-6xl">
        {/* Encabezado de sección */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center rounded-full bg-gradient-to-r from-[#0F3D91] to-[#047857] px-4 py-1.5 text-xs font-bold tracking-wide text-white uppercase shadow-md shadow-blue-900/20">
            {aboutContent.eyebrow}
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#1E293B] sm:text-4xl">
            {aboutContent.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {aboutContent.subtitle}
          </p>
        </motion.div>

        {/* Identidad Institucional y Mascota Lobos CBT */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="neu-card mt-12 overflow-hidden rounded-3xl p-5 sm:p-8"
        >
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Tarjeta de Mascota Lobos CBT animada haciendo dominadas */}
            <div className="neu-institutional-banner relative flex flex-col items-center justify-center overflow-hidden rounded-2xl p-6 text-center text-white lg:col-span-5">
              <AnimatedSoccerMascot
                src={aboutContent.identityCard.mascot.src}
                alt={aboutContent.identityCard.mascot.alt}
              />
              <p className="mt-2 text-base font-extrabold text-white">
                {aboutContent.identityCard.mascot.title}
              </p>
              <p className="mt-1 max-w-xs text-xs leading-relaxed text-blue-100">
                {aboutContent.identityCard.mascot.subtitle}
              </p>
            </div>

            {/* Trayectoria e indicadores */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-7">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-700/10 px-3 py-1 text-xs font-bold text-emerald-800">
                  <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Trayectoria del Plantel</span>
                </div>
                <h3 className="mt-3 text-2xl font-extrabold text-[#1E293B] sm:text-[1.7rem]">
                  {aboutContent.identityCard.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {aboutContent.identityCard.description}
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {aboutContent.identityCard.facts.map((fact) => (
                  <div key={fact.label} className="neu-inset rounded-2xl p-4">
                    <p className="text-[11px] font-bold tracking-wide text-slate-500 uppercase">
                      {fact.label}
                    </p>
                    <p className="mt-1 text-sm font-extrabold text-[#0F274A]">
                      {fact.value}
                    </p>
                  </div>
                ))}
              </div>

              <div>
                <a
                  href={aboutContent.identityCard.galleryLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neu-pill inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-bold text-blue-900"
                >
                  <span>{aboutContent.identityCard.galleryLink.label}</span>
                  <ExternalLink className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tarjetas neumórficas interactivas: Misión, Visión y Valores */}
        <div
          role="tablist"
          aria-label="Pilares institucionales del CBT Polotitlán"
          className="mt-12 grid gap-6 md:grid-cols-3"
        >
          {aboutContent.pillars.map((pillar, index) => {
            const Icon = PILLAR_ICONS[pillar.id];
            const isSelected = pillar.id === selectedId;

            return (
              <motion.button
                key={pillar.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`about-panel-${pillar.id}`}
                id={`about-tab-${pillar.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setSelectedId(pillar.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className={`group relative flex flex-col items-start rounded-3xl p-6 text-left transition-all duration-300 sm:p-7 ${
                  isSelected
                    ? 'neu-inset ring-2 ring-blue-700/35'
                    : 'neu-card neu-card-hover'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-3">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${pillar.accentGradient} text-white shadow-lg shadow-blue-900/15 transition-transform duration-300 group-hover:scale-105`}
                  >
                    <Icon className="h-5.5 w-5.5" aria-hidden="true" />
                  </span>

                  <span
                    className={`rounded-full border px-3 py-1 text-[11px] font-bold ${pillar.accentBadgeClass}`}
                  >
                    {pillar.badge}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold text-[#1E293B]">
                  {pillar.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {pillar.summary}
                </p>

                <span
                  className={`mt-5 inline-flex items-center gap-1.5 text-xs font-bold transition-colors ${
                    isSelected
                      ? 'text-blue-800'
                      : 'text-slate-500 group-hover:text-blue-800'
                  }`}
                >
                  <span>{isSelected ? 'Mostrando detalle activo' : 'Explorar enfoque'}</span>
                  <span
                    className={`inline-block h-1.5 w-1.5 rounded-full ${
                      isSelected ? 'bg-emerald-600' : 'bg-slate-400 group-hover:bg-blue-700'
                    }`}
                  />
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Panel detallado interactivo del pilar seleccionado */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activePillar.id}
            role="tabpanel"
            id={`about-panel-${activePillar.id}`}
            aria-labelledby={`about-tab-${activePillar.id}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="neu-card mt-8 rounded-3xl p-6 sm:p-8 lg:p-10"
          >
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${activePillar.accentGradient} text-white shadow-md`}
                  >
                    <ActiveIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold tracking-wider text-emerald-700 uppercase">
                      {activePillar.badge}
                    </p>
                    <h3 className="text-2xl font-extrabold text-[#1E293B]">
                      {activePillar.title} Institucional
                    </h3>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {activePillar.extendedText}
                </p>
              </div>

              <div
                className={`grid gap-4 lg:col-span-7 ${
                  activePillar.items.length === 4 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'
                }`}
              >
                {activePillar.items.map((subItem) => (
                  <div
                    key={subItem.title}
                    className="neu-inset flex flex-col justify-between rounded-2xl p-4 sm:p-5"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-600"
                        aria-hidden="true"
                      />
                      <h4 className="text-sm font-bold text-[#1E293B]">
                        {subItem.title}
                      </h4>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                      {subItem.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
