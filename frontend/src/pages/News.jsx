import { useState } from 'react';
import { motion } from 'framer-motion';
import { RiNewspaperLine, RiSearchLine, RiExternalLinkLine, RiTimeLine } from 'react-icons/ri';
import { useQuery } from '@tanstack/react-query';
import { newsApi } from '../services/cryptoApi';
import { formatRelativeTime } from '../utils/formatters';
import { CardSkeleton } from '../components/ui/Skeleton';
import useDebounce from '../hooks/useDebounce';

const CATEGORIES = ['All', 'Bitcoin', 'Ethereum', 'DeFi', 'NFT', 'Altcoins', 'Regulation', 'Trading'];

function NewsCard({ article, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="glass-card overflow-hidden hover:border-accent/30 transition-all group cursor-pointer"
    >
      <a href={article.url} target="_blank" rel="noopener noreferrer" className="block">
        {article.image && (
          <div className="relative h-48 overflow-hidden bg-primary-800">
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
              onError={(e) => {
                e.target.parentElement.innerHTML = `<div class="w-full h-full flex items-center justify-center text-4xl">📰</div>`;
              }}
            />
            <div className="absolute top-3 left-3">
              <span className="badge bg-primary-900/80 border-accent/20 text-accent text-xs backdrop-blur-sm">
                {article.category || 'Crypto'}
              </span>
            </div>
          </div>
        )}

        <div className="p-5">
          <h3 className="text-white font-semibold text-base leading-tight mb-2 group-hover:text-accent transition-colors line-clamp-2">
            {article.title}
          </h3>

          {article.description && (
            <p className="text-gray-400 text-sm leading-relaxed mb-3 line-clamp-2">
              {article.description}
            </p>
          )}

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-gray-500 text-xs font-medium">{article.source}</span>
              {article.publishedAt && (
                <>
                  <span className="text-gray-600">•</span>
                  <div className="flex items-center gap-1 text-gray-500 text-xs">
                    <RiTimeLine className="text-xs" />
                    {formatRelativeTime(article.publishedAt)}
                  </div>
                </>
              )}
            </div>
            <div className="flex items-center gap-1 text-accent text-xs">
              Read more <RiExternalLinkLine />
            </div>
          </div>
        </div>
      </a>
    </motion.article>
  );
}

function News() {
  const [category, setCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearch = useDebounce(searchQuery, 500);

  const { data, isLoading, error } = useQuery({
    queryKey: ['news', category, debouncedSearch],
    queryFn: () =>
      newsApi.getNews({
        category: category === 'All' ? undefined : category,
        q: debouncedSearch,
        limit: 12,
      }).then((r) => r.data),
    staleTime: 5 * 60 * 1000,
  });

  const articles = data?.articles || [];

  return (
    <div className="page-container">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-center gap-3 mb-1">
          <RiNewspaperLine className="text-accent text-3xl" />
          <h1 className="text-3xl font-black text-white">Crypto News</h1>
        </div>
        <p className="text-gray-400">Latest news and updates from the crypto world</p>
      </motion.div>

      {/* Search */}
      <div className="relative mb-5 max-w-md">
        <RiSearchLine className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search news..."
          className="input pl-9"
        />
      </div>

      {/* Category tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 no-scrollbar">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-1.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
              category === cat
                ? 'bg-accent text-primary-900 shadow-glow'
                : 'bg-primary-800 text-gray-400 hover:text-white border border-card-border'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* News grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, i) => <CardSkeleton key={i} />)}
        </div>
      ) : error ? (
        <div className="text-center py-12">
          <p className="text-gray-500">Failed to load news. Please try again.</p>
        </div>
      ) : articles.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-4xl mb-4">📰</p>
          <p className="text-gray-400">No news found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {articles.map((article, i) => (
            <NewsCard key={article.id || i} article={article} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}

export default News;
