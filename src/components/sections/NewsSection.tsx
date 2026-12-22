import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Calendar, Sparkles } from 'lucide-react';
import {
  newsPosts,
  newsSectionContent,
  type NewsArticle,
  type NewsCategory,
} from '../../data/content';
import { NewsModal } from './NewsModal';

const CATEGORY_COLORS: Record<NewsArticle['category'], string> = {
  Convocatorias: 'bg-[#0F3D91] text-white border-[#0F3D91]',
  Académico: 'bg-[#1D4ED8] text-white border-[#1D4ED8]',
  Vinculación: 'bg-[#047857] text-white border-[#047857]',
  Comunidad: 'bg-[#0F5146] text-white border-[#0F5146]',
};

export function NewsSection() {
  const [selectedCategory, setSelectedCategory] = useState<NewsCategory>('Todas');
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);

  const filteredArticles = useMemo(() => {
    if (selectedCategory === 'Todas') return newsPosts;
    return newsPosts.filter((post) => post.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="avisos"
      className="relative px-4 py-18 sm:px-6 sm:py-22 lg:px-8 lg:py-26"
    >
      <div className="mx-auto max-w-6xl">
        {/* Cabecera + Mascota + Filtro por categoría */}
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
                src={`${import.meta.env.BASE_URL}images/mascota-lobos-aviso.png`}
                alt="Mascota Lobos CBT saludando en avisos"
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
                {newsSectionContent.eyebrow}
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#1E293B] sm:text-4xl">
                {newsSectionContent.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                {newsSectionContent.subtitle}
              </p>
            </motion.div>
          </div>

          {/* Barra segmentada Soft UI para categorías */}
          <div
            role="group"
            aria-label="Filtrar publicaciones por categoría"
            className="neu-inset flex flex-wrap gap-1.5 self-start rounded-2xl p-1.5 lg:self-auto"
          >
            {newsSectionContent.categories.map((category) => {
              const isSelected = category === selectedCategory;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={isSelected}
                  className={`relative rounded-xl px-3.5 py-2 text-xs font-bold transition-colors sm:text-[13px] ${
                    isSelected
                      ? 'text-blue-800'
                      : 'text-slate-600 hover:text-[#1E293B]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="newsCategoryActive"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="neu-surface absolute inset-0 -z-10 rounded-xl"
                    />
                  )}
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Cuadrícula de publicaciones */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map((post, index) => (
            <motion.article
              key={post.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="neu-card neu-card-hover group flex flex-col justify-between rounded-3xl p-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`rounded-full border px-3 py-1 text-xs font-bold ${CATEGORY_COLORS[post.category]}`}
                  >
                    {post.category}
                  </span>

                  {post.featured && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600/12 px-2.5 py-1 text-[11px] font-bold text-emerald-800">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      Destacado
                    </span>
                  )}
                </div>

                <h3 className="mt-4 text-lg font-bold leading-snug text-[#1E293B] transition-colors group-hover:text-blue-800">
                  {post.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-6 border-t border-white/75 pt-4">
                <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-blue-700" aria-hidden="true" />
                    {post.date}
                  </span>
                  <span>{post.readTime}</span>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveArticle(post)}
                  className="neu-pill mt-4 flex w-full items-center justify-between rounded-2xl px-4 py-2.5 text-xs font-bold text-[#1E293B] transition-colors group-hover:text-blue-800"
                >
                  <span>Leer nota completa</span>
                  <ArrowUpRight className="h-4 w-4 text-blue-700" aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Modal / Vista rápida */}
      <NewsModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
        onSelectArticle={(article) => setActiveArticle(article)}
        articles={filteredArticles}
      />
    </section>
  );
}
