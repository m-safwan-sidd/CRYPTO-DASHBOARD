import { useState } from 'react';
import { motion } from 'framer-motion';
import { RiExchangeLine, RiExternalLinkLine, RiArrowUpLine, RiArrowDownLine } from 'react-icons/ri';
import { useExchanges } from '../hooks/useCrypto';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import ErrorState from '../components/ui/ErrorState';

function Exchanges() {
  const [page, setPage] = useState(1);
  const { data: exchanges, isLoading, error, refetch } = useExchanges(page);

  if (isLoading) {
    return (
      <div className="page-container flex justify-center py-20">
        <LoadingSpinner size="lg" text="Loading exchanges..." />
      </div>
    );
  }

  if (error) {
    return <div className="page-container"><ErrorState onRetry={refetch} /></div>;
  }

  const startRank = (page - 1) * 20 + 1;

  return (
    <div className="page-container">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-center gap-3 mb-1">
          <RiExchangeLine className="text-accent text-3xl" />
          <h1 className="text-3xl font-black text-white">Exchanges</h1>
        </div>
        <p className="text-gray-400">Top cryptocurrency exchanges ranked by trading volume</p>
      </motion.div>

      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="crypto-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Exchange</th>
                <th className="text-right hidden sm:table-cell">Trust Score</th>
                <th className="text-right">24h Volume (BTC)</th>
                <th className="text-right hidden md:table-cell">Vol Change 24h</th>
                <th className="text-right hidden lg:table-cell">Year Est.</th>
                <th className="text-right hidden lg:table-cell">Country</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {(exchanges || []).map((exchange, i) => (
                <motion.tr
                  key={exchange.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.03 }}
                  className="border-b border-card-border/50 hover:bg-primary-800/40 transition-colors"
                >
                  <td className="py-4 px-4">
                    <span className="text-gray-500 font-mono text-sm">{startRank + i}</span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={exchange.image}
                        alt={exchange.name}
                        className="w-8 h-8 rounded-lg"
                        onError={(e) => { e.target.src = 'https://via.placeholder.com/32'; }}
                      />
                      <div>
                        <p className="text-white font-semibold text-sm">{exchange.name}</p>
                        {exchange.has_trading_incentive && (
                          <span className="text-xs text-warning">Incentivized</span>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-right hidden sm:table-cell">
                    <div className="flex items-center justify-end gap-1">
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{
                          backgroundColor:
                            exchange.trust_score >= 8 ? '#16C784'
                              : exchange.trust_score >= 5 ? '#F3A92F'
                              : '#EA3943',
                        }}
                      />
                      <span className="text-white font-mono text-sm">{exchange.trust_score}/10</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <span className="text-white font-mono text-sm">
                      ₿{exchange.trade_volume_24h_btc?.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right hidden md:table-cell">
                    {exchange.trade_volume_24h_btc_normalized && (
                      <span className={`font-mono text-sm ${
                        exchange.trade_volume_24h_btc_normalized >= 0 ? 'text-success' : 'text-danger'
                      }`}>
                        {exchange.trade_volume_24h_btc_normalized >= 0 ? '+' : ''}
                        {exchange.trade_volume_24h_btc_normalized?.toFixed(1)}%
                      </span>
                    )}
                  </td>
                  <td className="py-4 px-4 text-right hidden lg:table-cell">
                    <span className="text-gray-400 text-sm">{exchange.year_established || '—'}</span>
                  </td>
                  <td className="py-4 px-4 text-right hidden lg:table-cell">
                    <span className="text-gray-400 text-sm">{exchange.country || '—'}</span>
                  </td>
                  <td className="py-4 px-4">
                    {exchange.url && (
                      <a
                        href={exchange.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ghost p-1.5 gap-1 text-xs"
                      >
                        Visit <RiExternalLinkLine />
                      </a>
                    )}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-card-border">
          <span className="text-gray-500 text-sm">Page {page}</span>
          <div className="flex gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="btn-secondary py-1.5 px-3 text-sm"
            >
              Previous
            </button>
            <button
              onClick={() => setPage((p) => p + 1)}
              disabled={(exchanges?.length || 0) < 20}
              className="btn-secondary py-1.5 px-3 text-sm"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Exchanges;
