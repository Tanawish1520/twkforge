import { useState } from 'react';
import { Search, Calendar, Clock, ArrowRight, ArrowLeft, BookOpen, Sparkles } from 'lucide-react';
import { BlogPost, Language } from '../types';
import { BLOG_DATA, TRANSLATIONS } from '../translations';

interface BlogSectionProps {
  language: Language;
}

export default function BlogSection({ language }: BlogSectionProps) {
  const t = TRANSLATIONS[language];
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  // Filter posts
  const filteredPosts = BLOG_DATA.filter((post) => {
    const category = language === 'en' ? post.categoryEn : post.categoryFi;
    const title = language === 'en' ? post.titleEn : post.titleFi;
    const summary = language === 'en' ? post.summaryEn : post.summaryFi;

    const matchesSearch =
      title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      summary.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === 'all' || category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Get unique categories for filters
  const categories = ['all', ...Array.from(new Set(BLOG_DATA.map((p) => language === 'en' ? p.categoryEn : p.categoryFi)))];

  // Get featured post (the first one)
  const featuredPost = BLOG_DATA[0];

  if (activePost) {
    return (
      <section id="blog-reading-view" className="py-20 sm:py-28 bg-white dark:bg-slate-900 transition-colors duration-300 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Back button */}
          <button
            onClick={() => {
              setActivePost(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            id="blog-back-btn"
            className="inline-flex items-center gap-2 font-sans text-sm font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white mb-8 group cursor-pointer"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            {t.backToBlog}
          </button>

          {/* Post Header */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 text-xs">
              <span className="px-2.5 py-1 rounded bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-cyan-400 font-sans font-bold uppercase tracking-wider">
                {language === 'en' ? activePost.categoryEn : activePost.categoryFi}
              </span>
              <span className="text-slate-400 dark:text-slate-500">•</span>
              <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400 font-medium">
                <Calendar size={12} />
                <span>{activePost.date}</span>
              </div>
              <span className="text-slate-400 dark:text-slate-500">•</span>
              <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400 font-medium">
                <Clock size={12} />
                <span>{language === 'en' ? activePost.readTimeEn : activePost.readTimeFi}</span>
              </div>
            </div>

            <h1 className="font-sans font-extrabold text-3xl sm:text-4xl lg:text-5xl text-slate-900 dark:text-white leading-tight">
              {language === 'en' ? activePost.titleEn : activePost.titleFi}
            </h1>

            <p className="font-sans text-base sm:text-lg text-slate-600 dark:text-slate-400 italic border-l-2 border-blue-600 dark:border-cyan-500 pl-4">
              {language === 'en' ? activePost.summaryEn : activePost.summaryFi}
            </p>
          </div>

          {/* Featured image */}
          <div className="my-10 aspect-video w-full rounded-3xl overflow-hidden shadow-lg border border-slate-200/50 dark:border-slate-850/50">
            <img
              src={activePost.image}
              alt={language === 'en' ? activePost.titleEn : activePost.titleFi}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Post Content */}
          <div className="prose dark:prose-invert prose-blue max-w-none font-sans text-slate-700 dark:text-slate-350 space-y-6 leading-relaxed">
            {(language === 'en' ? activePost.contentEn : activePost.contentFi)
              .split('\n\n')
              .map((paragraph, index) => {
                if (paragraph.startsWith('###')) {
                  return (
                    <h3 key={index} className="font-sans font-bold text-xl sm:text-2xl text-slate-900 dark:text-white pt-4">
                      {paragraph.replace('###', '').trim()}
                    </h3>
                  );
                }
                if (paragraph.startsWith('-')) {
                  return (
                    <ul key={index} className="list-disc pl-6 space-y-2">
                      {paragraph
                        .split('\n')
                        .map((li, lidx) => (
                          <li key={lidx}>{li.replace('-', '').trim()}</li>
                        ))}
                    </ul>
                  );
                }
                return (
                  <p key={index} className="text-sm sm:text-base">
                    {paragraph}
                  </p>
                );
              })}
          </div>

          {/* Author footer banner */}
          <div className="mt-16 p-6 sm:p-8 bg-slate-50 dark:bg-slate-950/60 rounded-2xl border border-slate-200/40 dark:border-slate-800/40 flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-tr from-blue-600 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold">
              TWK
            </div>
            <div>
              <div className="font-sans font-bold text-sm text-slate-900 dark:text-white">
                TWK Forge Intelligence Unit
              </div>
              <div className="font-sans text-xs text-slate-500">
                {language === 'en' 
                  ? 'Written and verified by senior technical directors.' 
                  : 'Kirjoittanut ja vahvistanut johtavat teknologia-arkkitehdit.'}
              </div>
            </div>
          </div>

        </div>
      </section>
    );
  }

  return (
    <section id="blog-page" className="py-20 sm:py-28 bg-slate-50 dark:bg-slate-950 transition-colors duration-300 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="font-sans text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-cyan-400">
            {language === 'en' ? 'Knowledge Hub' : 'Tietopankki'}
          </span>
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-slate-900 dark:text-white leading-tight">
            {t.blogTitle}
          </h2>
          <p className="font-sans text-base sm:text-lg text-slate-600 dark:text-slate-400">
            {t.blogSubtitle}
          </p>
        </div>

        {/* Featured Post Card Cover */}
        {featuredPost && searchQuery === '' && selectedCategory === 'all' && (
          <div 
            onClick={() => {
              setActivePost(featuredPost);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            id={`blog-featured-card`}
            className="group mb-16 bg-white dark:bg-slate-900/40 border border-slate-200/60 dark:border-slate-800/60 p-6 sm:p-8 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center cursor-pointer hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300"
          >
            <div className="lg:col-span-6 relative rounded-2xl overflow-hidden aspect-video">
              <img
                src={featuredPost.image}
                alt={language === 'en' ? featuredPost.titleEn : featuredPost.titleFi}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700"
              />
              <span className="absolute top-4 left-4 bg-blue-600 text-white font-sans text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded">
                {t.featuredArticle}
              </span>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-3 text-xs">
                <span className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-sans font-bold uppercase tracking-wider">
                  {language === 'en' ? featuredPost.categoryEn : featuredPost.categoryFi}
                </span>
                <span className="text-slate-400">•</span>
                <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400 font-medium">
                  <Calendar size={12} />
                  <span>{featuredPost.date}</span>
                </div>
              </div>

              <h3 className="font-sans font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                {language === 'en' ? featuredPost.titleEn : featuredPost.titleFi}
              </h3>

              <p className="font-sans text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                {language === 'en' ? featuredPost.summaryEn : featuredPost.summaryFi}
              </p>

              <div className="pt-2 flex items-center justify-between">
                <span className="font-sans text-xs text-slate-400 font-medium flex items-center gap-1">
                  <Clock size={12} />
                  {language === 'en' ? featuredPost.readTimeEn : featuredPost.readTimeFi}
                </span>
                <button className="flex items-center gap-1 font-sans text-xs font-bold text-blue-600 dark:text-cyan-400 group-hover:translate-x-0.5 transition-all">
                  {t.readPost}
                  <ArrowRight size={13} />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Filters and Search toolbar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-200 dark:border-slate-800/80">
          
          {/* Category tabs */}
          <div className="flex flex-wrap gap-1.5 order-2 md:order-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                id={`blog-category-filter-${cat}`}
                className={`px-3.5 py-1.5 rounded-lg font-sans text-xs font-bold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/40'
                }`}
              >
                {cat === 'all' ? (language === 'en' ? 'All Articles' : 'Kaikki artikkelit') : cat}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative max-w-sm w-full order-1 md:order-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              id="blog-search-input"
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 text-xs sm:text-sm text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500"
            />
          </div>

        </div>

        {/* Articles list grid */}
        {filteredPosts.length === 0 ? (
          <div className="text-center py-16 space-y-3">
            <BookOpen className="mx-auto text-slate-300 dark:text-slate-700" size={48} />
            <h3 className="font-sans font-bold text-slate-700 dark:text-slate-300 text-lg">
              {language === 'en' ? 'No articles match your query.' : 'Hakua vastaavia artikkeleita ei löytynyt.'}
            </h3>
            <p className="font-sans text-xs sm:text-sm text-slate-400 max-w-md mx-auto">
              {language === 'en' 
                ? 'Try adjusting your search filters or clearing the input bar.' 
                : 'Kokeile muuttaa hakusanoja tai tyhjentää hakukenttä.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                onClick={() => {
                  setActivePost(post);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                id={`blog-card-${post.id}`}
                className="group bg-white dark:bg-slate-900/30 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl overflow-hidden flex flex-col justify-between cursor-pointer hover:border-blue-500/50 hover:shadow-lg transition-all duration-300"
              >
                <div>
                  <div className="aspect-video w-full overflow-hidden relative">
                    <img
                      src={post.image}
                      alt={language === 'en' ? post.titleEn : post.titleFi}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    />
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-2 text-[10px]">
                      <span className="px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-cyan-400 font-sans font-bold uppercase tracking-wider">
                        {language === 'en' ? post.categoryEn : post.categoryFi}
                      </span>
                      <span className="text-slate-400">•</span>
                      <span className="font-medium text-slate-400">{post.date}</span>
                    </div>

                    <h3 className="font-sans font-bold text-base sm:text-lg text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors line-clamp-2">
                      {language === 'en' ? post.titleEn : post.titleFi}
                    </h3>

                    <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
                      {language === 'en' ? post.summaryEn : post.summaryFi}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-4 mt-auto border-t border-slate-100 dark:border-slate-850/40 flex items-center justify-between text-xs font-sans">
                  <span className="text-slate-400 flex items-center gap-1">
                    <Clock size={12} />
                    {language === 'en' ? post.readTimeEn : post.readTimeFi}
                  </span>
                  <span className="font-bold text-blue-600 dark:text-cyan-400 flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
                    {language === 'en' ? 'Read' : 'Lue'}
                    <ArrowRight size={12} />
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
