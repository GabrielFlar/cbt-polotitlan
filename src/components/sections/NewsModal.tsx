import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Building2,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  X,
} from 'lucide-react';
import type { NewsArticle } from '../../data/content';

interface NewsModalProps {
  article: NewsArticle | null;
  onClose: () => void;
  onSelectArticle: (article: NewsArticle) => void;
  articles: NewsArticle[];
}

const CATEGORY_BADGE_STYLE: Record<NewsArticle['category'], string> = {
  Convocatorias: 'bg-blue-700/12 text-blue-900 border-blue-200',
  Académico: 'bg-blue-600/12 text-blue-800 border-blue-200',
  Vinculación: 'bg-emerald-700/12 text-emerald-900 border-emerald-200',
  Comunidad: 'bg-emerald-600/12 text-emerald-800 border-emerald-200',
};

export function NewsModal({
  article,
  onClose,
  onSelectArticle,
  articles,
}: NewsModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!article) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 40);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [article, onClose]);

  const currentIndex = article
    ? articles.findIndex((item) => item.id === article.id)
    : -1;
  const prevArticle = currentIndex > 0 ? articles[currentIndex - 1] : null;
  const nextArticle =
    currentIndex >= 0 && currentIndex < articles.length - 1
      ? articles[currentIndex + 1]
      : null;

  return (
    <AnimatePresence>
      {article && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="news-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm"
          />

          <motion.article
            key={article.id}
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="neu-card relative z-10 flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl"
          >
            {/* Cabecera fija */}
            <div className="flex items-start justify-between gap-4 border-b border-white/70 px-6 pt-6 pb-4 sm:px-8">
              <span
                className={`rounded-full border px-3 py-1 text-xs font-bold ${CATEGORY_BADGE_STYLE[article.category]}`}
              >
                {article.category}
              </span>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Cerrar vista rápida de la nota"
                className="neu-pill inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-slate-700"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Cuerpo con scroll interno */}
            <div className="overflow-y-auto px-6 py-5 sm:px-8 sm:py-6">
              <h3
                id="news-modal-title"
                className="text-2xl font-extrabold leading-snug text-[#1E293B] sm:text-[1.65rem]"
              >
                {article.title}
              </h3>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-blue-800" aria-hidden="true" />
                  {article.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Building2 className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                  {article.department}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                  {article.readTime}
                </span>
              </div>

              <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                {article.content.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {article.highlights.length > 0 && (
                <div className="neu-inset mt-6 rounded-2xl p-5">
                  <h4 className="text-xs font-bold tracking-wider text-blue-900 uppercase">
                    Puntos clave de este aviso
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {article.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Pie del modal */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/70 bg-white/30 px-6 py-4 sm:px-8">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={!prevArticle}
                  onClick={() => prevArticle && onSelectArticle(prevArticle)}
                  className="neu-pill inline-flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 disabled:pointer-events-none disabled:opacity-45"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Anterior</span>
                </button>
                <button
                  type="button"
                  disabled={!nextArticle}
                  onClick={() => nextArticle && onSelectArticle(nextArticle)}
                  className="neu-pill inline-flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 disabled:pointer-events-none disabled:opacity-45"
                >
                  <span>Siguiente</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="neu-btn-primary rounded-xl px-5 py-2 text-xs font-bold sm:text-sm"
              >
                Cerrar nota
              </button>
            </div>
          </motion.article>
        </div>
      )}
    </AnimatePresence>
  );
}
