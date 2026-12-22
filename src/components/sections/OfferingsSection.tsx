import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Clock,
  Cpu,
  FlaskConical,
  GraduationCap,
  PenTool,
  Users,
} from 'lucide-react';
import {
  educationalOfferings,
  offeringsSectionContent,
  type EducationalOffering,
  type OfferingGroup,
  type OfferingIconKey,
} from '../../data/content';

const OFFERING_ICONS: Record<OfferingIconKey, typeof Cpu> = {
  cpu: Cpu,
  penTool: PenTool,
  graduation: GraduationCap,
  flask: FlaskConical,
  users: Users,
};

function OfferingCard({
  item,
  index,
}: {
  item: EducationalOffering;
  index: number;
}) {
  const Icon = OFFERING_ICONS[item.icon];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.42, delay: index * 0.06 }}
      className="iso-perspective"
    >
      <article className="neu-card neu-card-hover group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-6 sm:p-7">
        {/* Detalle geométrico isométrico sutil en esquina superior derecha */}
        <svg
          viewBox="0 0 96 96"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -top-2 -right-2 h-24 w-24 opacity-25 transition-all duration-500 group-hover:scale-105 group-hover:opacity-45"
        >
          <path
            d="M48 14L78 31V65L48 82L18 65V31L48 14Z"
            stroke={item.accentFrom}
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <path
            d="M48 14L78 31L48 48L18 31L48 14Z"
            fill={item.accentTo}
            fillOpacity="0.14"
          />
          <path
            d="M48 48V82M48 48L78 31M48 48L18 31"
            stroke={item.accentFrom}
            strokeOpacity="0.35"
            strokeWidth="1.2"
          />
        </svg>

        <div>
          {/* Pedestal 3D / Isométrico + Etiqueta de código */}
          <div className="flex items-start justify-between gap-3">
            <div className="relative flex h-16 w-16 items-center justify-center">
              <span
                aria-hidden="true"
                className="neu-inset absolute bottom-0.5 h-11 w-11 rounded-2xl transition-transform duration-300 group-hover:scale-95"
                style={{
                  transform: 'rotateX(54deg) rotateZ(-45deg)',
                }}
              />
              <span
                className="relative z-10 flex h-12 w-12 -translate-y-1.5 items-center justify-center rounded-2xl text-white shadow-lg transition-transform duration-300 ease-out group-hover:-translate-y-3 group-hover:scale-105"
                style={{
                  background: `linear-gradient(135deg, ${item.accentFrom}, ${item.accentTo})`,
                  boxShadow: `0 12px 22px -6px ${item.accentFrom}55`,
                }}
              >
                <Icon className="h-5.5 w-5.5" aria-hidden="true" />
              </span>
            </div>

            <span className="neu-inset rounded-full px-3 py-1 text-[11px] font-bold tracking-wide text-slate-600">
              {item.code}
            </span>
          </div>

          <p className="mt-4 text-xs font-bold tracking-wide text-emerald-700 uppercase">
            {item.group}
          </p>

          <h3 className="mt-1.5 text-xl font-bold text-[#1E293B] transition-colors group-hover:text-blue-900">
            {item.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            {item.summary}
          </p>
        </div>

        <div className="mt-6">
          <div className="flex flex-wrap gap-2">
            {item.competencies.map((comp) => (
              <span
                key={comp}
                className="neu-inset rounded-xl px-2.5 py-1 text-[11px] font-semibold text-slate-700"
              >
                {comp}
              </span>
            ))}
          </div>

          <div className="mt-5 flex items-center gap-2 border-t border-white/75 pt-4 text-xs font-semibold text-slate-500">
            <Clock className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
            <span>{item.durationOrMode}</span>
          </div>
        </div>
      </article>
    </motion.div>
  );
}

export function OfferingsSection() {
  const [selectedGroup, setSelectedGroup] = useState<OfferingGroup>('Todas');

  const specialties = useMemo(
    () => educationalOfferings.filter((item) => item.group === 'Especialidades'),
    [],
  );

  const activities = useMemo(
    () => educationalOfferings.filter((item) => item.group === 'Enfoque y Actividades'),
    [],
  );

  return (
    <section
      id="oferta"
      className="relative px-4 py-18 sm:px-6 sm:py-22 lg:px-8 lg:py-26"
    >
      <div className="mx-auto max-w-6xl">
        {/* Encabezado + Mascota con laptop + filtro */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex items-center gap-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45 }}
              className="hidden shrink-0 sm:block"
            >
              <img
                src={`${import.meta.env.BASE_URL}images/mascota-lobos-estudio.png`}
                alt="Mascota Lobos CBT mostrando laptop de oferta educativa"
                loading="lazy"
                className="h-32 w-auto object-contain drop-shadow-[0_12px_18px_rgba(15,39,74,0.28)] lg:h-36"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="max-w-xl"
            >
              <span className="inline-flex items-center rounded-full bg-gradient-to-r from-[#0F3D91] to-[#047857] px-4 py-1.5 text-xs font-bold tracking-wide text-white uppercase shadow-md shadow-blue-900/20">
                {offeringsSectionContent.eyebrow}
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#1E293B] sm:text-4xl">
                {offeringsSectionContent.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                {offeringsSectionContent.subtitle}
              </p>
            </motion.div>
          </div>

          <div
            role="group"
            aria-label="Filtrar oferta educativa y enfoque"
            className="neu-inset flex flex-wrap gap-1.5 self-start rounded-2xl p-1.5 lg:self-auto"
          >
            {offeringsSectionContent.groups.map((group) => {
              const isSelected = group === selectedGroup;
              return (
                <button
                  key={group}
                  type="button"
                  onClick={() => setSelectedGroup(group)}
                  aria-pressed={isSelected}
                  className={`relative rounded-xl px-3.5 py-2 text-xs font-bold transition-colors sm:text-[13px] ${
                    isSelected
                      ? 'text-emerald-800'
                      : 'text-slate-600 hover:text-[#1E293B]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="offeringGroupActive"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="neu-surface absolute inset-0 -z-10 rounded-xl"
                    />
                  )}
                  {group}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2 Carreras Técnicas en retícula simétrica */}
        {(selectedGroup === 'Todas' || selectedGroup === 'Especialidades') && (
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {specialties.map((item, index) => (
              <OfferingCard key={item.id} item={item} index={index} />
            ))}
          </div>
        )}

        {/* Enfoque formativo y actividades */}
        {(selectedGroup === 'Todas' || selectedGroup === 'Enfoque y Actividades') && (
          <div
            className={`grid gap-6 sm:grid-cols-2 lg:grid-cols-3 ${
              selectedGroup === 'Todas' ? 'mt-8' : 'mt-10'
            }`}
          >
            {activities.map((item, index) => (
              <OfferingCard key={item.id} item={item} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
