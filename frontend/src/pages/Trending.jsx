import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { RiFireLine, RiArrowUpLine } from 'react-icons/ri';
import { useTrending } from '../hooks/useCrypto';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import ErrorState from '../components/ui/ErrorState';

function Trending() {
  const { data, isLoading, error, refetch } = useTrending();

  if (isLoading) {
    return (
      <div className="page-container flex justify-center py-20">
        <LoadingSpinner size="lg" text="Loading trending coins..." />
      </div>
    );
  }

  if (error) {
    return <div className="page-container"><ErrorState onRetry={refetch} /></div>;
  }

  const trending = data?.coins || [];
  const nfts = data?.nfts || [];

  return (
    <div className="page-container">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-center gap-3 mb-1">
          <RiFireLine className="text-bitcoin text-3xl" />
          <h1 className="text-3xl font-black text-white">Trending</h1>
        </div>
        <p className="text-gray-400">Top trending coins on CoinGecko in the last 24 hours</p>
      </motion.div>

      {/* Trending coins */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-white mb-4">🔥 Trending Coins</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {trending.map(({ item }, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link to={`/coins/${item.id}`}>
                <div className="glass-card p-5 hover:border-accent/30 transition-all cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <div className="relative flex-shrink-0">
                      <img src={item.large} alt={item.name} className="w-12 h-12 rounded-2xl" />
                      <span className="absolute -top-2 -right-2 w-6 h-6 bg-bitcoin text-primary-900 text-xs font-bold rounded-full flex items-center justify-center">
                        {i + 1}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-white font-bold group-hover:text-accent transition-colors truncate">
                        {item.name}
                      </h3>
                      <p className="text-gray-500 text-sm uppercase font-mono">{item.symbol}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-gray-400 text-xs">Rank</p>
                      <p className="text-white font-bold">#{item.market_cap_rank || 'N/A'}</p>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="bg-primary-800 rounded-xl p-3">
                      <p className="text-gray-500 text-xs mb-1">BTC Price</p>
                      <p className="text-white font-mono text-sm font-medium">
                        ₿{item.price_btc ? item.price_btc.toFixed(8) : 'N/A'}
                      </p>
                    </div>
                    <div className="bg-primary-800 rounded-xl p-3">
                      <p className="text-gray-500 text-xs mb-1">Score</p>
                      <div className="flex items-center gap-1.5">
                        <RiArrowUpLine className="text-accent text-sm" />
                        <p className="text-accent font-bold">#{item.score + 1}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Trending NFTs */}
      {nfts.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-white mb-4">🎨 Trending NFTs</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {nfts.map((nft, i) => (
              <motion.div
                key={nft.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass-card p-5"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={nft.thumb}
                    alt={nft.name}
                    className="w-12 h-12 rounded-xl object-cover"
                    onError={(e) => { e.target.src = 'https://via.placeholder.com/48'; }}
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white font-semibold truncate">{nft.name}</h3>
                    <p className="text-gray-500 text-xs">{nft.symbol}</p>
                  </div>
                  <span className="badge-accent">#{i + 1}</span>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-gray-500 text-xs">Floor Price</span>
                  <span className="text-white font-mono text-sm">
                    {nft.floor_price_in_native_currency?.toFixed(4)} {nft.native_currency_symbol?.toUpperCase()}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Trending;
