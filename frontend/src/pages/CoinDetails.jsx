import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  RiArrowLeftLine, RiBookmarkLine, RiBookmarkFill, RiExternalLinkLine,
  RiArrowUpLine, RiArrowDownLine, RiAddLine,
} from 'react-icons/ri';
import { useCoin, useWatchlist, useAddToWatchlist, useRemoveFromWatchlist } from '../hooks/useCrypto';
import PriceChart from '../components/charts/PriceChart';
import PriceChange from '../components/ui/PriceChange';
import { formatMarketCap, formatNumber, formatDate, formatPrice, formatSupply } from '../utils/formatters';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import ErrorState from '../components/ui/ErrorState';
import { useAuth } from '../context/AuthContext';
import { useCurrency } from '../context/CurrencyContext';
import { toast } from 'react-toastify';

function StatItem({ label, value, change }) {
  return (
    <div className="glass-card p-4">
      <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">{label}</p>
      <p className="text-white font-bold font-mono text-sm">{value}</p>
      {change !== undefined && change !== null && <PriceChange value={change} size="xs" />}
    </div>
  );
}

function CoinDetails() {
  const { id } = useParams();
  const { isAuthenticated } = useAuth();
  const { symbol, formatPrice: fmt } = useCurrency();
  const [convertAmount, setConvertAmount] = useState('1');

  const { data: coin, isLoading, error, refetch } = useCoin(id);
  const { data: watchlist } = useWatchlist({ enabled: isAuthenticated });
  const addToWatchlist = useAddToWatchlist();
  const removeFromWatchlist = useRemoveFromWatchlist();

  const isWatched = watchlist?.coins?.some((c) => c.coinId === id) || false;

  const handleWatchToggle = () => {
    if (!isAuthenticated) {
      toast.info('Please login to use watchlist');
      return;
    }
    if (isWatched) {
      removeFromWatchlist.mutate(id);
    } else {
      addToWatchlist.mutate({
        coinId: coin.id,
        coinSymbol: coin.symbol,
        coinName: coin.name,
        coinImage: coin.image?.large,
      });
    }
  };

  if (isLoading) return <div className="page-container flex justify-center py-20"><LoadingSpinner size="lg" /></div>;
  if (error) return <div className="page-container"><ErrorState message="Failed to load coin data" onRetry={refetch} /></div>;
  if (!coin) return null;

  const price = coin.market_data?.current_price?.usd;
  const change24h = coin.market_data?.price_change_percentage_24h;
  const isPositive = change24h >= 0;
  const convertedValue = (parseFloat(convertAmount) || 0) * price;

  return (
    <div className="page-container">
      {/* Back button */}
      <Link to="/markets" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6 text-sm">
        <RiArrowLeftLine />
        Back to Markets
      </Link>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6 mb-6"
      >
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6">
          {/* Coin info */}
          <div className="flex items-center gap-4 flex-1">
            <div className="relative">
              <img
                src={coin.image?.large}
                alt={coin.name}
                className="w-16 h-16 rounded-2xl"
              />
              <span className="absolute -bottom-1 -right-1 text-xs bg-primary-700 text-gray-400 px-1.5 rounded-md font-mono">
                #{coin.market_cap_rank}
              </span>
            </div>
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-2xl font-black text-white">{coin.name}</h1>
                <span className="badge-accent">{coin.symbol?.toUpperCase()}</span>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                {coin.categories?.slice(0, 2).map((cat) => (
                  <span key={cat} className="badge bg-primary-700 text-gray-400 border-0">
                    {cat}
                  </span>
                ))}
                {coin.links?.homepage?.[0] && (
                  <a
                    href={coin.links.homepage[0]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="badge bg-primary-700 text-gray-400 border-0 gap-1 hover:text-accent transition-colors"
                  >
                    Website <RiExternalLinkLine />
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Price */}
          <div className="text-right">
            <div className="text-4xl font-black text-white font-mono mb-1">
              {symbol}{price?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 8 })}
            </div>
            <div className="flex items-center justify-end gap-3">
              <PriceChange value={change24h} size="lg" />
              <span className="text-gray-500 text-sm">24h</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <button
              onClick={handleWatchToggle}
              className={`btn gap-2 ${isWatched ? 'btn-primary' : 'btn-secondary'}`}
            >
              {isWatched ? <RiBookmarkFill /> : <RiBookmarkLine />}
              {isWatched ? 'Watching' : 'Watchlist'}
            </button>
          </div>
        </div>
      </motion.div>

      {/* Chart */}
      <div className="mb-6">
        <PriceChart coinId={id} isPositive={isPositive} />
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3 mb-6">
        <StatItem label="Market Cap" value={formatMarketCap(coin.market_data?.market_cap?.usd, symbol)} />
        <StatItem label="24h Volume" value={formatMarketCap(coin.market_data?.total_volume?.usd, symbol)} />
        <StatItem label="24h High" value={`${symbol}${coin.market_data?.high_24h?.usd?.toLocaleString()}`} />
        <StatItem label="24h Low" value={`${symbol}${coin.market_data?.low_24h?.usd?.toLocaleString()}`} />
        <StatItem label="ATH" value={`${symbol}${coin.market_data?.ath?.usd?.toLocaleString()}`} change={coin.market_data?.ath_change_percentage?.usd} />
        <StatItem label="ATL" value={`${symbol}${coin.market_data?.atl?.usd?.toLocaleString()}`} change={coin.market_data?.atl_change_percentage?.usd} />
        <StatItem label="Circulating Supply" value={formatSupply(coin.market_data?.circulating_supply, coin.symbol)} />
        <StatItem label="Total Supply" value={formatSupply(coin.market_data?.total_supply, coin.symbol)} />
        <StatItem label="Max Supply" value={formatSupply(coin.market_data?.max_supply, coin.symbol)} />
        <StatItem label="7d Change" value="" change={coin.market_data?.price_change_percentage_7d} />
        <StatItem label="30d Change" value="" change={coin.market_data?.price_change_percentage_30d} />
        <StatItem label="1y Change" value="" change={coin.market_data?.price_change_percentage_1y} />
      </div>

      {/* Bottom grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Description */}
        <div className="lg:col-span-2">
          <div className="glass-card p-6">
            <h2 className="text-lg font-bold text-white mb-4">About {coin.name}</h2>
            {coin.description?.en ? (
              <div
                className="text-gray-400 text-sm leading-relaxed prose prose-invert max-w-none"
                dangerouslySetInnerHTML={{
                  __html: coin.description.en.replace(/<a/g, '<a class="text-accent hover:underline" target="_blank"'),
                }}
              />
            ) : (
              <p className="text-gray-500 text-sm">No description available.</p>
            )}
          </div>
        </div>

        {/* Converter */}
        <div>
          <div className="glass-card p-6">
            <h2 className="text-lg font-bold text-white mb-4">Price Calculator</h2>
            <div className="space-y-4">
              <div>
                <label className="text-gray-400 text-sm mb-2 block">Amount ({coin.symbol?.toUpperCase()})</label>
                <input
                  type="number"
                  value={convertAmount}
                  onChange={(e) => setConvertAmount(e.target.value)}
                  className="input"
                  placeholder="Enter amount"
                  min="0"
                />
              </div>
              <div className="bg-primary-800 rounded-xl p-4">
                <p className="text-gray-500 text-xs mb-1">Value in USD</p>
                <p className="text-2xl font-bold text-white font-mono">
                  ${convertedValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </div>
              <div className="text-center text-gray-600 text-sm">
                1 {coin.symbol?.toUpperCase()} = ${price?.toLocaleString()}
              </div>
            </div>

            {/* Price changes */}
            <div className="mt-6">
              <h3 className="text-sm font-semibold text-gray-400 mb-3">Price Changes</h3>
              <div className="space-y-2">
                {[
                  { label: '1 Hour', value: coin.market_data?.price_change_percentage_1h_in_currency?.usd },
                  { label: '24 Hours', value: coin.market_data?.price_change_percentage_24h },
                  { label: '7 Days', value: coin.market_data?.price_change_percentage_7d },
                  { label: '30 Days', value: coin.market_data?.price_change_percentage_30d },
                  { label: '1 Year', value: coin.market_data?.price_change_percentage_1y },
                ].map(({ label, value }) => (
                  <div key={label} className="flex items-center justify-between">
                    <span className="text-gray-500 text-sm">{label}</span>
                    <PriceChange value={value} size="sm" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CoinDetails;
