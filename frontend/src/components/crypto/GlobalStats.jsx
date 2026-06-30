import { motion } from 'framer-motion';
import { useGlobalData } from '../../hooks/useCrypto';
import { formatMarketCap, formatNumber, formatPercent } from '../../utils/formatters';
import Skeleton from '../ui/Skeleton';
import PriceChange from '../ui/PriceChange';

function GlobalStats() {
  const { data, isLoading } = useGlobalData();

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="glass-card p-4">
            <Skeleton className="w-24 mb-2" />
            <Skeleton className="w-16 h-6" />
          </div>
        ))}
      </div>
    );
  }

  if (!data?.data) return null;

  const d = data.data;

  const stats = [
    {
      label: 'Market Cap',
      value: formatMarketCap(d.total_market_cap?.usd),
      change: d.market_cap_change_percentage_24h_usd,
    },
    {
      label: '24h Volume',
      value: formatMarketCap(d.total_volume?.usd),
    },
    {
      label: 'BTC Dominance',
      value: `${d.market_cap_percentage?.btc?.toFixed(1)}%`,
      change: null,
    },
    {
      label: 'ETH Dominance',
      value: `${d.market_cap_percentage?.eth?.toFixed(1)}%`,
    },
    {
      label: 'Active Coins',
      value: formatNumber(d.active_cryptocurrencies, 0),
    },
    {
      label: 'Markets',
      value: formatNumber(d.markets, 0),
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          className="glass-card p-4"
        >
          <p className="text-gray-500 text-xs uppercase tracking-wide mb-1">{stat.label}</p>
          <p className="text-white font-bold font-mono text-sm">{stat.value}</p>
          {stat.change !== undefined && stat.change !== null && (
            <PriceChange value={stat.change} size="xs" showIcon={true} />
          )}
        </motion.div>
      ))}
    </div>
  );
}

export default GlobalStats;
