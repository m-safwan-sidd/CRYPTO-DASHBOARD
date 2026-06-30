import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { RiDeleteBinLine, RiLineChartLine } from 'react-icons/ri';
import { useWatchlist, useRemoveFromWatchlist } from '../hooks/useCrypto';
import EmptyState from '../components/ui/EmptyState';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import PriceChange from '../components/ui/PriceChange';
import { useCurrency } from '../context/CurrencyContext';
import { cryptoApi } from '../services/cryptoApi';
import { useQuery } from '@tanstack/react-query';

function Watchlist() {
  const { symbol } = useCurrency();
  const { data: watchlist, isLoading } = useWatchlist();
  const removeFromWatchlist = useRemoveFromWatchlist();

  const coinIds = watchlist?.coins?.map((c) => c.coinId).join(',') || '';

  // Get live data for watched coins
  const { data: liveData } = useQuery({
    queryKey: ['watchlist-live', coinIds],
    queryFn: () => coinIds
      ? cryptoApi.getMarkets({ ids: coinIds, per_page: 100 }).then((r) => r.data.data)
      : [],
    enabled: !!coinIds,
    refetchInterval: 60000,
  });

  if (isLoading) {
    return (
      <div className="page-container flex justify-center py-20">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const coins = watchlist?.coins || [];

  // Enrich with live data
  const enrichedCoins = coins.map((c) => ({
    ...c,
    ...(liveData?.find((d) => d.id === c.coinId) || {}),
  }));

  return (
    <div className="page-container">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <h1 className="text-3xl font-black text-white">Watchlist</h1>
        <p className="text-gray-400 mt-1">
          {coins.length} coin{coins.length !== 1 ? 's' : ''} tracked
        </p>
      </motion.div>

      {coins.length === 0 ? (
        <EmptyState
          icon="⭐"
          title="Your watchlist is empty"
          description="Browse the market and add coins to your watchlist to track them here."
          actionLabel="Browse Markets"
          actionTo="/markets"
        />
      ) : (
        <div className="glass-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="crypto-table">
              <thead>
                <tr>
                  <th>Coin</th>
                  <th className="text-right">Price</th>
                  <th className="text-right">24h</th>
                  <th className="text-right hidden md:table-cell">7d</th>
                  <th className="text-right hidden sm:table-cell">Market Cap</th>
                  <th className="text-right hidden lg:table-cell">Volume</th>
                  <th className="text-center">Added</th>
                  <th className="w-24">Actions</th>
                </tr>
              </thead>
              <tbody>
                {enrichedCoins.map((coin, i) => (
                  <motion.tr
                    key={coin.coinId}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.03 }}
                    className="border-b border-card-border/50 hover:bg-primary-800/40 transition-colors"
                  >
                    <td className="py-4 px-4">
                      <Link to={`/coins/${coin.coinId}`} className="flex items-center gap-3 group">
                        <img
                          src={coin.coinImage || coin.image}
                          alt={coin.coinName}
                          className="w-8 h-8 rounded-full"
                          onError={(e) => { e.target.src = `https://via.placeholder.com/32`; }}
                        />
                        <div>
                          <p className="text-white font-medium text-sm group-hover:text-accent transition-colors">
                            {coin.coinName}
                          </p>
                          <p className="text-gray-500 text-xs uppercase font-mono">{coin.coinSymbol}</p>
                        </div>
                      </Link>
                    </td>
                    <td className="py-4 px-4 text-right">
                      {coin.current_price ? (
                        <span className="text-white font-mono text-sm">
                          {symbol}{coin.current_price?.toLocaleString('en-US', {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: coin.current_price < 1 ? 6 : 2,
                          })}
                        </span>
                      ) : (
                        <span className="text-gray-500 text-sm">—</span>
                      )}
                    </td>
                    <td className="py-4 px-4 text-right">
                      {coin.price_change_percentage_24h !== undefined ? (
                        <PriceChange value={coin.price_change_percentage_24h} size="xs" />
                      ) : <span className="text-gray-500">—</span>}
                    </td>
                    <td className="py-4 px-4 text-right hidden md:table-cell">
                      {coin.price_change_percentage_7d_in_currency !== undefined ? (
                        <PriceChange value={coin.price_change_percentage_7d_in_currency} size="xs" />
                      ) : <span className="text-gray-500">—</span>}
                    </td>
                    <td className="py-4 px-4 text-right hidden sm:table-cell">
                      <span className="text-gray-300 font-mono text-sm">
                        {coin.market_cap
                          ? `${symbol}${(coin.market_cap / 1e9).toFixed(2)}B`
                          : '—'}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right hidden lg:table-cell">
                      <span className="text-gray-300 font-mono text-sm">
                        {coin.total_volume
                          ? `${symbol}${(coin.total_volume / 1e6).toFixed(1)}M`
                          : '—'}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className="text-gray-500 text-xs">
                        {new Date(coin.addedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-1">
                        <Link
                          to={`/coins/${coin.coinId}`}
                          className="p-1.5 rounded-lg text-gray-500 hover:text-accent hover:bg-accent/10 transition-all"
                          title="View details"
                        >
                          <RiLineChartLine className="text-sm" />
                        </Link>
                        <button
                          onClick={() => removeFromWatchlist.mutate(coin.coinId)}
                          className="p-1.5 rounded-lg text-gray-500 hover:text-danger hover:bg-danger/10 transition-all"
                          title="Remove"
                        >
                          <RiDeleteBinLine className="text-sm" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default Watchlist;
