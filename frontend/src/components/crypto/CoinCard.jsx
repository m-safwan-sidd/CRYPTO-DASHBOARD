import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { RiBookmarkLine, RiBookmarkFill } from 'react-icons/ri';
import SparklineChart from '../charts/SparklineChart';
import PriceChange from '../ui/PriceChange';
import { formatPrice, formatMarketCap } from '../../utils/formatters';
import { useCurrency } from '../../context/CurrencyContext';

function CoinCard({ coin, index, isWatched = false, onWatchToggle }) {
  const { symbol: currencySymbol } = useCurrency();
  const change = coin.price_change_percentage_24h;
  const isPositive = change >= 0;
  const sparklineData = coin.sparkline_in_7d?.price || [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Link to={`/coins/${coin.id}`} className="block group">
        <div className="glass-card p-4 hover:border-accent/30 transition-all duration-300 cursor-pointer">
          {/* Header */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img
                  src={coin.image}
                  alt={coin.name}
                  className="w-10 h-10 rounded-full"
                  loading="lazy"
                  onError={(e) => { e.target.src = `https://via.placeholder.com/40?text=${coin.symbol[0]}`; }}
                />
                <span className="absolute -bottom-1 -right-1 bg-primary-700 text-gray-400 text-[9px] px-1 rounded font-mono">
                  #{coin.market_cap_rank}
                </span>
              </div>
              <div>
                <p className="text-white font-semibold text-sm group-hover:text-accent transition-colors">
                  {coin.name}
                </p>
                <p className="text-gray-500 text-xs uppercase">{coin.symbol}</p>
              </div>
            </div>

            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onWatchToggle?.(coin);
              }}
              className={`p-1.5 rounded-lg transition-all ${
                isWatched
                  ? 'text-accent bg-accent/10'
                  : 'text-gray-500 hover:text-accent hover:bg-accent/5'
              }`}
            >
              {isWatched ? <RiBookmarkFill className="text-base" /> : <RiBookmarkLine className="text-base" />}
            </button>
          </div>

          {/* Price */}
          <div className="mb-3">
            <p className="text-xl font-bold text-white font-mono">
              {currencySymbol}{coin.current_price?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 6 })}
            </p>
            <div className="flex items-center gap-2 mt-0.5">
              <PriceChange value={change} size="xs" />
              <span className="text-gray-600 text-xs">24h</span>
            </div>
          </div>

          {/* Sparkline */}
          <div className="h-12 mb-3">
            <SparklineChart
              data={sparklineData}
              color={isPositive ? '#14F195' : '#EA3943'}
            />
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-card-border">
            <div>
              <p className="text-gray-500 text-xs">Market Cap</p>
              <p className="text-gray-300 text-xs font-mono">
                {formatMarketCap(coin.market_cap, currencySymbol)}
              </p>
            </div>
            <div>
              <p className="text-gray-500 text-xs">Volume 24h</p>
              <p className="text-gray-300 text-xs font-mono">
                {formatMarketCap(coin.total_volume, currencySymbol)}
              </p>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default CoinCard;
