import { Link } from 'react-router-dom';
import { RiBookmarkLine, RiBookmarkFill, RiAddLine } from 'react-icons/ri';
import SparklineChart from '../charts/SparklineChart';
import PriceChange from '../ui/PriceChange';
import { formatMarketCap, formatNumber } from '../../utils/formatters';
import { useCurrency } from '../../context/CurrencyContext';

function CoinRow({ coin, rank, isWatched = false, onWatchToggle, onAddToPortfolio, compact = false }) {
  const { symbol } = useCurrency();
  const change24h = coin.price_change_percentage_24h;
  const change7d = coin.price_change_percentage_7d_in_currency;
  const isPositive = change24h >= 0;
  const sparklineData = coin.sparkline_in_7d?.price || [];

  return (
    <tr className="border-b border-card-border/50 hover:bg-primary-800/40 transition-colors cursor-pointer group">
      {/* Rank */}
      <td className="py-4 px-4">
        <div className="flex items-center gap-2">
          {onWatchToggle && (
            <button
              onClick={(e) => { e.stopPropagation(); onWatchToggle(coin); }}
              className={`p-1 rounded transition-all opacity-0 group-hover:opacity-100 ${
                isWatched ? 'text-accent opacity-100' : 'text-gray-500 hover:text-accent'
              }`}
            >
              {isWatched ? <RiBookmarkFill className="text-sm" /> : <RiBookmarkLine className="text-sm" />}
            </button>
          )}
          <span className="text-gray-500 font-mono text-sm w-6 text-center">{rank}</span>
        </div>
      </td>

      {/* Coin */}
      <td className="py-4 px-4">
        <Link to={`/coins/${coin.id}`} className="flex items-center gap-3">
          <img
            src={coin.image}
            alt={coin.name}
            className="w-8 h-8 rounded-full flex-shrink-0"
            loading="lazy"
            onError={(e) => { e.target.src = `https://via.placeholder.com/32?text=${coin.symbol[0]}`; }}
          />
          <div>
            <p className="text-white font-medium text-sm group-hover:text-accent transition-colors">
              {coin.name}
            </p>
            <p className="text-gray-500 text-xs uppercase font-mono">{coin.symbol}</p>
          </div>
        </Link>
      </td>

      {/* Price */}
      <td className="py-4 px-4 text-right">
        <span className="text-white font-mono font-medium text-sm">
          {symbol}{coin.current_price?.toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: coin.current_price < 1 ? 6 : 2,
          })}
        </span>
      </td>

      {/* 1h change */}
      {!compact && (
        <td className="py-4 px-4 text-right hidden xl:table-cell">
          <PriceChange value={coin.price_change_percentage_1h_in_currency} size="xs" />
        </td>
      )}

      {/* 24h change */}
      <td className="py-4 px-4 text-right">
        <PriceChange value={change24h} size="xs" />
      </td>

      {/* 7d change */}
      {!compact && (
        <td className="py-4 px-4 text-right hidden md:table-cell">
          <PriceChange value={change7d} size="xs" />
        </td>
      )}

      {/* Market cap */}
      <td className="py-4 px-4 text-right hidden sm:table-cell">
        <span className="text-gray-300 font-mono text-sm">
          {formatMarketCap(coin.market_cap, symbol)}
        </span>
      </td>

      {/* Volume */}
      {!compact && (
        <td className="py-4 px-4 text-right hidden lg:table-cell">
          <span className="text-gray-300 font-mono text-sm">
            {formatMarketCap(coin.total_volume, symbol)}
          </span>
        </td>
      )}

      {/* Sparkline */}
      {!compact && (
        <td className="py-4 px-4 hidden xl:table-cell">
          <div className="w-28 h-12">
            <SparklineChart
              data={sparklineData}
              color={isPositive ? '#14F195' : '#EA3943'}
            />
          </div>
        </td>
      )}

      {/* Actions */}
      {onAddToPortfolio && (
        <td className="py-4 px-4">
          <button
            onClick={() => onAddToPortfolio(coin)}
            className="p-1.5 rounded-lg text-gray-500 hover:text-accent hover:bg-accent/10 transition-all opacity-0 group-hover:opacity-100"
            title="Add to portfolio"
          >
            <RiAddLine className="text-base" />
          </button>
        </td>
      )}
    </tr>
  );
}

export default CoinRow;
