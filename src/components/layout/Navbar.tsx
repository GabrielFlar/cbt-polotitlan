import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import {
  navigationItems,
  siteConfig,
  type NavSectionId,
} from '../../data/content';
import { CbtLogo } from '../brand/CbtLogo';

export function Navbar() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('inicio');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds: NavSectionId[] = ['inicio', 'nosotros', 'avisos', 'oferta', 'contacto'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id as NavSectionId;
          setActiveSection(id);
        }
      },
      {
        rootMargin: '-28% 0px -45% 0px',
        threshold: [0.15, 0.35, 0.6],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (id: NavSectionId) => {
    setActiveSection(id);
    setMobileOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto max-w-6xl">
        <nav
          aria-label="Navegación principal"
          className={`neu-navbar flex items-center justify-between rounded-3xl px-4 py-2.5 transition-all duration-300 sm:px-6 ${
            scrolled ? 'shadow-lg' : ''
          }`}
        >
          {/* Marca institucional */}
          <a
            href="#inicio"
            onClick={() => handleLinkClick('inicio')}
            className="group flex items-center gap-3 rounded-2xl pr-2 transition-opacity hover:opacity-90"
          >
            <span className="neu-surface flex h-10 w-13 shrink-0 items-center justify-center rounded-2xl px-1.5">
              <CbtLogo
                variant="icon"
                className="h-7 w-auto transition-transform duration-300 group-hover:scale-105"
              />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-sm font-extrabold tracking-tight text-[#0F274A] sm:text-base">
                {siteConfig.shortName}
              </span>
              <span className="hidden text-[11px] font-semibold text-emerald-700 sm:block">
                Bachillerato Tecnológico
              </span>
            </span>
          </a>

          {/* Enlaces desktop */}
          <ul className="hidden items-center gap-1 rounded-2xl p-1 md:flex">
            {navigationItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={() => handleLinkClick(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative inline-flex items-center rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'text-white'
                        : 'text-slate-700 hover:text-[#0F3D91]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavIndicator"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-[#0F3D91] to-[#047857] shadow-md shadow-blue-900/20"
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Acceso directo a Oferta Educativa + Botón menú móvil */}
          <div className="flex items-center gap-2">
            <a
              href="#oferta"
              onClick={() => handleLinkClick('oferta')}
              aria-current={activeSection === 'oferta' ? 'page' : undefined}
              className={`hidden items-center gap-1.5 rounded-2xl px-4 py-2 text-xs font-bold transition-all lg:inline-flex ${
                activeSection === 'oferta'
                  ? 'neu-btn-primary'
                  : 'neu-pill text-[#0F274A]'
              }`}
            >
              <span>Oferta Educativa</span>
              <ArrowUpRight
                className={`h-3.5 w-3.5 ${
                  activeSection === 'oferta' ? 'text-white' : 'text-emerald-700'
                }`}
                aria-hidden="true"
              />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
              className="neu-pill inline-flex h-10 w-10 items-center justify-center rounded-2xl text-[#0F274A] md:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        {/* Menú desplegable móvil */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="neu-card mt-3 rounded-3xl p-4 md:hidden"
            >
              <ul className="flex flex-col gap-1.5">
                {navigationItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        onClick={() => handleLinkClick(item.id)}
                        className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold transition-all ${
                          isActive
                            ? 'bg-gradient-to-r from-[#0F3D91] to-[#047857] text-white shadow-md'
                            : 'text-slate-700 hover:bg-white/60'
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span className="h-2 w-2 rounded-full bg-white" />
                        )}
                      </a>
                    </li>
                  );
                })}
                <li className="pt-2">
                  <a
                    href="#oferta"
                    onClick={() => handleLinkClick('oferta')}
                    className="neu-btn-primary flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold"
                  >
                    <span>Explorar Oferta Educativa</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
