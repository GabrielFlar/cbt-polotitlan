import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import {
  contactContent,
  navigationItems,
  siteConfig,
  type SocialLink,
} from '../../data/content';
import { CbtLogo } from '../brand/CbtLogo';

const DETAIL_ICONS: Record<string, typeof MapPin> = {
  ubicacion: MapPin,
  horario: Clock,
  correo: Mail,
  telefono: Phone,
};

function SocialGlyph({ id }: { id: SocialLink['id'] }) {
  switch (id) {
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="currentColor" aria-hidden="true">
          <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.7v3h2.5V21h3.3z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
          <path d="M10 9.5l5 2.5-5 2.5v-5z" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'email':
      return <Mail className="h-4.5 w-4.5" aria-hidden="true" />;
  }
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [contactWay, setContactWay] = useState('');
  const [topic, setTopic] = useState(contactContent.inquiryTopics[0]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !contactWay.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setContactWay('');
    setMessage('');
  };

  return (
    <section id="contacto" className="relative px-4 pt-16 pb-20 sm:px-6 lg:px-8 lg:pb-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Columna izquierda: Datos de contacto y ubicación */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <span className="inline-flex items-center rounded-full bg-gradient-to-r from-[#0F3D91] to-[#047857] px-4 py-1.5 text-xs font-bold tracking-wide text-white uppercase shadow-md shadow-blue-900/20">
              {contactContent.eyebrow}
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#1E293B] sm:text-4xl">
              {contactContent.title}
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600">
              {contactContent.subtitle}
            </p>

            {/* Tarjetas de datos institucionales (sin truncamientos) */}
            <div className="mt-8 grid gap-4">
              {contactContent.details.map((detail) => {
                const Icon = DETAIL_ICONS[detail.id] ?? MapPin;
                const inner = (
                  <div className="flex items-center gap-4">
                    <span className="neu-inset flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-blue-800">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold tracking-wide text-slate-500 uppercase">
                        {detail.label}
                      </p>
                      <p className="mt-0.5 text-sm font-extrabold text-[#0F274A] sm:text-base">
                        {detail.value}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600">
                        {detail.sublabel}
                      </p>
                    </div>
                  </div>
                );

                return detail.href ? (
                  <a
                    key={detail.id}
                    href={detail.href}
                    className="neu-card neu-card-hover block rounded-3xl p-4 sm:p-5"
                  >
                    {inner}
                  </a>
                ) : (
                  <div key={detail.id} className="neu-card rounded-3xl p-4 sm:p-5">
                    {inner}
                  </div>
                );
              })}
            </div>

            {/* Tarjeta directa a CBT Polotitlán en Google Maps */}
            <div className="neu-institutional-banner mt-4 flex flex-col justify-between gap-4 rounded-3xl p-5 text-white sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-emerald-200">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-extrabold text-white">
                    {contactContent.locationTitle}
                  </p>
                  <p className="text-xs text-blue-100">
                    {contactContent.locationSublabel}
                  </p>
                </div>
              </div>

              <a
                href={contactContent.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-white px-4 py-2.5 text-xs font-extrabold text-[#0F274A] shadow-md transition-transform hover:-translate-y-0.5"
              >
                <span>Ver ubicación</span>
                <ExternalLink className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Columna derecha: Formulario de contacto */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="neu-card rounded-3xl p-6 sm:p-8 lg:col-span-6"
          >
            <h3 className="text-xl font-bold text-[#1E293B]">
              Envíanos un mensaje
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Canal de contacto directo para aspirantes, familias y empresas de la región.
            </p>

            {submitted ? (
              <div
                role="status"
                className="neu-inset mt-6 rounded-2xl p-6 text-center"
              >
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600/15 text-emerald-700">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </span>
                <h4 className="mt-4 text-lg font-bold text-[#1E293B]">
                  ¡Mensaje enviado con éxito!
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Gracias por comunicarte con el CBT Polotitlán. Nuestro equipo escolar dará seguimiento a tu consulta a la brevedad.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="neu-pill mt-5 inline-flex items-center rounded-xl px-5 py-2.5 text-xs font-bold text-[#1E293B]"
                >
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-bold text-slate-700"
                  >
                    Nombre completo
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej. María Fernanda López"
                    className="neu-inset w-full rounded-2xl px-4 py-3 text-sm text-[#1E293B] placeholder:text-slate-400"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-way"
                      className="mb-1.5 block text-xs font-bold text-slate-700"
                    >
                      Correo o teléfono
                    </label>
                    <input
                      id="contact-way"
                      type="text"
                      required
                      value={contactWay}
                      onChange={(e) => setContactWay(e.target.value)}
                      placeholder="correo@ejemplo.com"
                      className="neu-inset w-full rounded-2xl px-4 py-3 text-sm text-[#1E293B] placeholder:text-slate-400"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="mb-1.5 block text-xs font-bold text-slate-700"
                    >
                      Tema de interés
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="neu-inset w-full rounded-2xl px-4 py-3 text-sm text-[#1E293B]"
                    >
                      {contactContent.inquiryTopics.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-bold text-slate-700"
                  >
                    Mensaje
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Escribe tu duda sobre inscripciones, especialidades o vinculación..."
                    className="neu-inset w-full resize-none rounded-2xl px-4 py-3 text-sm text-[#1E293B] placeholder:text-slate-400"
                  />
                </div>

                <button
                  type="submit"
                  className="neu-btn-primary inline-flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Enviar consulta</span>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/**
 * Pie de página institucional compacto de ancho completo.
 */
export function SiteFooter() {
  return (
    <footer className="w-full border-t border-white/20 bg-gradient-to-r from-[#091E4A] via-[#0F3D91] to-[#064E3B] text-white">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-white/90 px-2.5 py-1.5 shadow-sm">
              <CbtLogo variant="full" className="h-7 w-auto shrink-0" />
            </div>
            <div>
              <p className="text-sm font-extrabold text-white">
                {siteConfig.shortName}
              </p>
              <p className="text-[11px] text-blue-100/80">
                {siteConfig.cycleLabel}
              </p>
            </div>
          </div>

          <nav aria-label="Enlaces del pie de página" className="flex flex-wrap gap-x-5 gap-y-2">
            {navigationItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="text-xs font-semibold text-blue-100 transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#oferta"
              className="text-xs font-semibold text-blue-100 transition-colors hover:text-white"
            >
              Oferta Educativa
            </a>
          </nav>

          <div className="flex items-center gap-2">
            {contactContent.socials.map((social) => {
              const isExternal = social.href.startsWith('http');
              return (
                <a
                  key={social.id}
                  href={social.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  aria-label={`${social.label}: ${social.handle}`}
                  title={`${social.label} (${social.handle})`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white transition-all hover:bg-white/20"
                >
                  <SocialGlyph id={social.id} />
                </a>
              );
            })}
          </div>
        </div>

        <div className="mt-4 flex flex-col items-start justify-between gap-1 border-t border-white/15 pt-4 text-[11px] text-blue-100/75 sm:flex-row sm:items-center">
          <p>{siteConfig.copyright}</p>
          <p>🎄 Felices fiestas · Tel. (427) 266 0666</p>
        </div>
      </div>
    </footer>
  );
}
