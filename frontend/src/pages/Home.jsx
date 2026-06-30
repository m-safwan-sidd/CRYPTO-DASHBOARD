import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { RiArrowRightLine, RiRocketLine, RiLineChartLine, RiBriefcaseLine } from 'react-icons/ri';
import GlobalStats from '../components/crypto/GlobalStats';
import CoinRow from '../components/crypto/CoinRow';
import CoinCard from '../components/crypto/CoinCard';
import FearGreedWidget from '../components/crypto/FearGreedWidget';
import { useMarkets, useTrending, useGlobalData, useWatchlist, useAddToWatchlist, useRemoveFromWatchlist } from '../hooks/useCrypto';
import { TableRowSkeleton, CardSkeleton } from '../components/ui/Skeleton';
import { useAuth } from '../context/AuthContext';
import { formatMarketCap, formatPercent } from '../utils/formatters';
import PriceChange from '../components/ui/PriceChange';
import { useCurrency } from '../context/CurrencyContext';

function Home() {
  const { isAuthenticated } = useAuth();
  const { symbol } = useCurrency();
  const { data: markets, isLoading: marketsLoading } = useMarkets({ per_page: 10 });
  const { data: trending, isLoading: trendingLoading } = useTrending();
  const { data: watchlist } = useWatchlist({ enabled: isAuthenticated });
  const addToWatchlist = useAddToWatchlist();
  const removeFromWatchlist = useRemoveFromWatchlist();

  const watchedIds = new Set(watchlist?.coins?.map((c) => c.coinId) || []);

  const handleWatchToggle = (coin) => {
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
  };

  const topGainers = [...(markets || [])].sort((a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h).slice(0, 3);
  const topLosers = [...(markets || [])].sort((a, b) => a.price_change_percentage_24h - b.price_change_percentage_24h).slice(0, 3);
  const trendingCoins = trending?.coins?.slice(0, 6) || [];

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary-800/30 to-transparent" />
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(rgba(20,241,149,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(20,241,149,0.4) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-accent/5 rounded-full filter blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-blue-500/5 rounded-full filter blur-3xl" />

        <div className="relative page-container py-16 lg:py-24">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-6"
            >
              <div className="live-dot" />
              Live Market Data
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6"
            >
              Your{' '}
              <span className="gradient-text">Premium</span>
              <br />
              Crypto Intelligence
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-gray-400 text-lg mb-8 max-w-xl mx-auto"
            >
              Track portfolios, monitor markets in real-time, set price alerts, and stay ahead with live data from 10,000+ cryptocurrencies.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link to="/markets" className="btn-primary text-base px-8 py-3 gap-2">
                <RiLineChartLine />
                Explore Markets
              </Link>
              {!isAuthenticated && (
                <Link to="/register" className="btn-outline text-base px-8 py-3 gap-2">
                  <RiRocketLine />
                  Get Started Free
                </Link>
              )}
              {isAuthenticated && (
                <Link to="/portfolio" className="btn-outline text-base px-8 py-3 gap-2">
                  <RiBriefcaseLine />
                  My Portfolio
                </Link>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      <div className="page-container space-y-8">
        {/* Global Stats */}
        <section>
          <GlobalStats />
        </section>

        {/* Market Overview + Fear&Greed */}
        <section className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          {/* Market table */}
          <div className="xl:col-span-3">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="section-title">Market Overview</h2>
                <p className="section-subtitle">Top cryptocurrencies by market cap</p>
              </div>
              <Link to="/markets" className="btn-ghost gap-1 text-sm">
                View All <RiArrowRightLine />
              </Link>
            </div>

            <div className="glass-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="crypto-table">
                  <thead>
                    <tr>
                      <th className="w-16">#</th>
                      <th>Coin</th>
                      <th className="text-right">Price</th>
                      <th className="text-right hidden xl:table-cell">1h</th>
                      <th className="text-right">24h</th>
                      <th className="text-right hidden md:table-cell">7d</th>
                      <th className="text-right hidden sm:table-cell">Market Cap</th>
                      <th className="text-right hidden lg:table-cell">Volume</th>
                      <th className="hidden xl:table-cell">7d Chart</th>
                    </tr>
                  </thead>
                  <tbody>
                    {marketsLoading
                      ? Array.from({ length: 10 }).map((_, i) => <TableRowSkeleton key={i} cols={9} />)
                      : markets?.map((coin, i) => (
                          <CoinRow
                            key={coin.id}
                            coin={coin}
                            rank={i + 1}
                            isWatched={watchedIds.has(coin.id)}
                            onWatchToggle={isAuthenticated ? handleWatchToggle : null}
                          />
                        ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Fear & Greed */}
          <div>
            <h2 className="section-title mb-4">Sentiment</h2>
            <FearGreedWidget />
          </div>
        </section>

        {/* Top Gainers & Losers */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2 h-2 rounded-full bg-success" />
              <h2 className="section-title">Top Gainers</h2>
              <span className="text-gray-500 text-sm ml-1">24h</span>
            </div>
            <div className="space-y-2">
              {marketsLoading
                ? Array.from({ length: 3 }).map((_, i) => <div key={i} className="skeleton h-16 rounded-xl" />)
                : topGainers.map((coin) => (
                    <Link key={coin.id} to={`/coins/${coin.id}`}>
                      <div className="glass-card p-3 flex items-center gap-3 hover:border-success/30 transition-all">
                        <img src={coin.image} alt={coin.name} className="w-8 h-8 rounded-full" />
                        <div className="flex-1 min-w-0">
                          <p className="text-white text-sm font-medium">{coin.name}</p>
                          <p className="text-gray-500 text-xs">{symbol}{coin.current_price?.toLocaleString()}</p>
                        </div>
                        <PriceChange value={coin.price_change_percentage_24h} size="sm" />
                      </div>
                    </Link>
                  ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2 h-2 rounded-full bg-danger" />
              <h2 className="section-title">Top Losers</h2>
              <span className="text-gray-500 text-sm ml-1">24h</span>
            </div>
            <div className="space-y-2">
              {marketsLoading
                ? Array.from({ length: 3 }).map((_, i) => <div key={i} className="skeleton h-16 rounded-xl" />)
                : topLosers.map((coin) => (
                    <Link key={coin.id} to={`/coins/${coin.id}`}>
                      <div className="glass-card p-3 flex items-center gap-3 hover:border-danger/30 transition-all">
                        <img src={coin.image} alt={coin.name} className="w-8 h-8 rounded-full" />
                        <div className="flex-1 min-w-0">
                          <p className="text-white text-sm font-medium">{coin.name}</p>
                          <p className="text-gray-500 text-xs">{symbol}{coin.current_price?.toLocaleString()}</p>
                        </div>
                        <PriceChange value={coin.price_change_percentage_24h} size="sm" />
                      </div>
                    </Link>
                  ))}
            </div>
          </div>
        </section>

        {/* Trending */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="section-title">🔥 Trending</h2>
              <p className="section-subtitle">Most searched coins in the last 24h</p>
            </div>
            <Link to="/trending" className="btn-ghost gap-1 text-sm">
              View All <RiArrowRightLine />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {trendingLoading
              ? Array.from({ length: 6 }).map((_, i) => <CardSkeleton key={i} />)
              : trendingCoins.map(({ item }, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link to={`/coins/${item.id}`}>
                      <div className="glass-card p-4 hover:border-accent/30 transition-all cursor-pointer">
                        <div className="flex items-center gap-3">
                          <div className="relative">
                            <img
                              src={item.large}
                              alt={item.name}
                              className="w-10 h-10 rounded-full"
                              loading="lazy"
                            />
                            <span className="absolute -top-1 -right-1 bg-bitcoin text-primary-900 text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                              {i + 1}
                            </span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-white font-semibold text-sm truncate">{item.name}</p>
                            <p className="text-gray-500 text-xs uppercase">{item.symbol}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-gray-400 text-xs">Score</p>
                            <p className="text-accent font-mono text-sm font-bold">
                              {item.score + 1}
                            </p>
                          </div>
                        </div>
                        <div className="mt-3 flex items-center justify-between">
                          <span className="text-gray-500 text-xs">Rank #{item.market_cap_rank || 'N/A'}</span>
                          <span className="text-gray-300 font-mono text-xs">
                            BTC {item.price_btc?.toFixed(8) || 'N/A'}
                          </span>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
          </div>
        </section>

        {/* CTA Banner */}
        {!isAuthenticated && (
          <section>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary-800 to-primary-900 border border-accent/20 p-8 lg:p-12"
            >
              <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full filter blur-3xl" />
              <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6">
                <div className="text-center lg:text-left">
                  <h2 className="text-3xl font-black text-white mb-2">
                    Ready to track your portfolio?
                  </h2>
                  <p className="text-gray-400 max-w-lg">
                    Join thousands of traders using CryptoDash to manage portfolios, set alerts, and stay ahead of the market.
                  </p>
                </div>
                <div className="flex gap-3 flex-shrink-0">
                  <Link to="/register" className="btn-primary text-base px-8 py-3">
                    Start for Free
                  </Link>
                  <Link to="/about" className="btn-secondary text-base px-6 py-3">
                    Learn More
                  </Link>
                </div>
              </div>
            </motion.div>
          </section>
        )}
      </div>
    </div>
  );
}

export default Home;
