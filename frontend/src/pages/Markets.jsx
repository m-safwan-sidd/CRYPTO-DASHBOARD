import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { RiSearchLine, RiFilter3Line, RiArrowUpDownLine } from 'react-icons/ri';
import { useMarkets, useWatchlist, useAddToWatchlist, useRemoveFromWatchlist } from '../hooks/useCrypto';
import CoinRow from '../components/crypto/CoinRow';
import { TableRowSkeleton } from '../components/ui/Skeleton';
import GlobalStats from '../components/crypto/GlobalStats';
import { useAuth } from '../context/AuthContext';
import useDebounce from '../hooks/useDebounce';

const SORT_OPTIONS = [
  { value: 'market_cap_desc', label: 'Market Cap ↓' },
  { value: 'market_cap_asc', label: 'Market Cap ↑' },
  { value: 'volume_desc', label: 'Volume ↓' },
  { value: 'gecko_desc', label: 'CoinGecko Score' },
  { value: 'price_asc', label: 'Price ↑' },
  { value: 'price_desc', label: 'Price ↓' },
];

function Markets() {
  const { isAuthenticated } = useAuth();
  const [page, setPage] = useState(1);
  const [perPage] = useState(50);
  const [sortBy, setSortBy] = useState('market_cap_desc');
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearch = useDebounce(searchQuery, 300);

  const { data: markets, isLoading, error } = useMarkets({
    per_page: perPage,
    page,
    order: sortBy,
  });

  const { data: watchlist } = useWatchlist({ enabled: isAuthenticated });
  const addToWatchlist = useAddToWatchlist();
  const removeFromWatchlist = useRemoveFromWatchlist();

  const watchedIds = new Set(watchlist?.coins?.map((c) => c.coinId) || []);

  const handleWatchToggle = useCallback((coin) => {
    if (!isAuthenticated) return;
    if (watchedIds.has(coin.id)) {
      removeFromWatchlist.mutate(coin.id);
    } else {
      addToWatchlist.mutate({
        coinId: coin.id,
        coinSymbol: coin.symbol,
        coinName: coin.name,
        coinImage: coin.image,
      });
    }
  }, [watchedIds, isAuthenticated]);

  // Client-side filter
  const filteredCoins = debouncedSearch
    ? (markets || []).filter(
        (c) =>
          c.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
          c.symbol.toLowerCase().includes(debouncedSearch.toLowerCase())
      )
    : markets || [];

  const startRank = (page - 1) * perPage + 1;

  return (
    <div className="page-container">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <h1 className="text-3xl font-black text-white mb-1">Crypto Markets</h1>
        <p className="text-gray-400">Real-time prices and market data for 10,000+ cryptocurrencies</p>
      </motion.div>

      {/* Global Stats */}
      <div className="mb-6">
        <GlobalStats />
      </div>

      {/* Filters */}
      <div className="glass-card p-4 mb-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          {/* Search */}
          <div className="flex-1 relative">
            <RiSearchLine className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name or symbol..."
              className="input pl-9"
            />
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2">
            <RiArrowUpDownLine className="text-gray-500 flex-shrink-0" />
            <select
              value={sortBy}
              onChange={(e) => { setSortBy(e.target.value); setPage(1); }}
              className="input w-auto min-w-48"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="crypto-table">
            <thead>
              <tr>
                <th className="w-16">#</th>
                <th>Coin</th>
                <th className="text-right">Price</th>
                <th className="text-right hidden xl:table-cell">1h %</th>
                <th className="text-right">24h %</th>
                <th className="text-right hidden md:table-cell">7d %</th>
                <th className="text-right hidden sm:table-cell">Market Cap</th>
                <th className="text-right hidden lg:table-cell">Volume (24h)</th>
                <th className="hidden xl:table-cell">7d Chart</th>
                {isAuthenticated && <th className="w-12"></th>}
              </tr>
            </thead>
            <tbody>
              {isLoading
                ? Array.from({ length: 20 }).map((_, i) => <TableRowSkeleton key={i} cols={9} />)
                : error
                ? (
                    <tr>
                      <td colSpan={9} className="text-center py-12 text-gray-500">
                        Failed to load market data. Please try again.
                      </td>
                    </tr>
                  )
                : filteredCoins.length === 0
                ? (
                    <tr>
                      <td colSpan={9} className="text-center py-12 text-gray-500">
                        No coins found matching "{debouncedSearch}"
                      </td>
                    </tr>
                  )
                : filteredCoins.map((coin, i) => (
                    <CoinRow
                      key={coin.id}
                      coin={coin}
                      rank={startRank + i}
                      isWatched={watchedIds.has(coin.id)}
                      onWatchToggle={isAuthenticated ? handleWatchToggle : null}
                    />
                  ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {!debouncedSearch && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-card-border">
            <span className="text-gray-500 text-sm">
              Showing {startRank}-{startRank + (markets?.length || 0) - 1}
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="btn-secondary py-1.5 px-3 text-sm"
              >
                Previous
              </button>
              <span className="text-gray-300 font-mono text-sm px-2">Page {page}</span>
              <button
                onClick={() => setPage((p) => p + 1)}
                disabled={(markets?.length || 0) < perPage}
                className="btn-secondary py-1.5 px-3 text-sm"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Markets;
