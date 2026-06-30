import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RiAddLine, RiPieChartLine, RiArrowUpLine, RiArrowDownLine, RiDeleteBinLine } from 'react-icons/ri';
import { usePortfolio, useAddAsset, useRemoveAsset } from '../hooks/useCrypto';
import { useForm } from 'react-hook-form';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { formatMarketCap, calculatePnL, formatPercent } from '../utils/formatters';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import EmptyState from '../components/ui/EmptyState';
import ConfirmDialog from '../components/ui/ConfirmDialog';
import PriceChange from '../components/ui/PriceChange';
import { useCurrency } from '../context/CurrencyContext';
import { cryptoApi } from '../services/cryptoApi';
import { useQuery } from '@tanstack/react-query';

const CHART_COLORS = ['#14F195', '#3B82F6', '#F7931A', '#8B5CF6', '#EC4899', '#F59E0B', '#10B981', '#6366F1'];

function AddAssetModal({ onClose }) {
  const { register, handleSubmit, watch, formState: { errors }, setValue } = useForm();
  const addAsset = useAddAsset();
  const [searchResults, setSearchResults] = useState([]);
  const [selectedCoin, setSelectedCoin] = useState(null);
  const [searching, setSearching] = useState(false);

  const coinSearch = watch('coinSearch');

  const doSearch = async (q) => {
    if (q?.length < 2) { setSearchResults([]); return; }
    setSearching(true);
    try {
      const { data } = await cryptoApi.search(q);
      setSearchResults(data.data?.coins?.slice(0, 6) || []);
    } catch {}
    setSearching(false);
  };

  const onSubmit = async (data) => {
    if (!selectedCoin) return;
    await addAsset.mutateAsync({
      coinId: selectedCoin.id,
      coinSymbol: selectedCoin.symbol,
      coinName: selectedCoin.name,
      coinImage: selectedCoin.thumb,
      quantity: parseFloat(data.quantity),
      priceAtPurchase: parseFloat(data.buyPrice),
      notes: data.notes,
    });
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="glass-card p-6 w-full max-w-md"
      >
        <h2 className="text-xl font-bold text-white mb-5">Add Asset</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Coin search */}
          <div>
            <label className="text-gray-400 text-sm mb-2 block">Select Coin</label>
            {selectedCoin ? (
              <div className="flex items-center gap-3 bg-primary-800 rounded-xl p-3">
                <img src={selectedCoin.thumb} alt={selectedCoin.name} className="w-8 h-8 rounded-full" />
                <div className="flex-1">
                  <p className="text-white font-medium text-sm">{selectedCoin.name}</p>
                  <p className="text-gray-500 text-xs uppercase">{selectedCoin.symbol}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCoin(null)}
                  className="text-gray-500 hover:text-white text-xs"
                >
                  Change
                </button>
              </div>
            ) : (
              <div className="relative">
                <input
                  {...register('coinSearch')}
                  onChange={(e) => { doSearch(e.target.value); }}
                  placeholder="Search coin name or symbol..."
                  className="input"
                />
                {searching && (
                  <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    <div className="w-4 h-4 border-2 border-accent/30 border-t-accent rounded-full animate-spin" />
                  </div>
                )}
                {searchResults.length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-1 glass-card z-10 overflow-hidden">
                    {searchResults.map((coin) => (
                      <button
                        key={coin.id}
                        type="button"
                        onClick={() => { setSelectedCoin(coin); setSearchResults([]); }}
                        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-primary-700 transition-colors text-left"
                      >
                        <img src={coin.thumb} alt={coin.name} className="w-7 h-7 rounded-full" />
                        <div>
                          <p className="text-white text-sm font-medium">{coin.name}</p>
                          <p className="text-gray-500 text-xs uppercase">{coin.symbol}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Quantity */}
          <div>
            <label className="text-gray-400 text-sm mb-2 block">Quantity</label>
            <input
              {...register('quantity', {
                required: 'Quantity is required',
                min: { value: 0.000001, message: 'Must be greater than 0' },
              })}
              type="number"
              step="any"
              placeholder="e.g. 0.5"
              className="input"
            />
            {errors.quantity && <p className="text-danger text-xs mt-1">{errors.quantity.message}</p>}
          </div>

          {/* Buy price */}
          <div>
            <label className="text-gray-400 text-sm mb-2 block">Buy Price (USD)</label>
            <input
              {...register('buyPrice', {
                required: 'Buy price is required',
                min: { value: 0, message: 'Must be 0 or greater' },
              })}
              type="number"
              step="any"
              placeholder="e.g. 45000"
              className="input"
            />
            {errors.buyPrice && <p className="text-danger text-xs mt-1">{errors.buyPrice.message}</p>}
          </div>

          {/* Notes */}
          <div>
            <label className="text-gray-400 text-sm mb-2 block">Notes (optional)</label>
            <input {...register('notes')} placeholder="e.g. Long-term hold" className="input" />
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-secondary flex-1">Cancel</button>
            <button
              type="submit"
              disabled={!selectedCoin || addAsset.isPending}
              className="btn-primary flex-1"
            >
              {addAsset.isPending ? 'Adding...' : 'Add Asset'}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}

function Portfolio() {
  const { symbol } = useCurrency();
  const { data: portfolio, isLoading } = usePortfolio();
  const removeAsset = useRemoveAsset();
  const [showAddModal, setShowAddModal] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  // Get live prices for portfolio coins
  const coinIds = portfolio?.assets?.map((a) => a.coinId).join(',') || '';
  const { data: prices } = useQuery({
    queryKey: ['portfolio-prices', coinIds],
    queryFn: () => cryptoApi.getPrices(coinIds, 'usd').then((r) => r.data.data),
    enabled: !!coinIds,
    refetchInterval: 60000,
  });

  if (isLoading) {
    return (
      <div className="page-container flex justify-center py-20">
        <LoadingSpinner size="lg" text="Loading portfolio..." />
      </div>
    );
  }

  const assets = portfolio?.assets || [];

  // Enrich assets with live prices
  const enrichedAssets = assets.map((asset) => {
    const livePrice = prices?.[asset.coinId]?.usd || 0;
    const currentValue = livePrice * asset.quantity;
    const { pnl, pnlPercent } = calculatePnL(currentValue, asset.totalInvested);
    return { ...asset, livePrice, currentValue, pnl, pnlPercent };
  });

  const totalCurrentValue = enrichedAssets.reduce((acc, a) => acc + a.currentValue, 0);
  const totalInvested = enrichedAssets.reduce((acc, a) => acc + a.totalInvested, 0);
  const { pnl: totalPnL, pnlPercent: totalPnLPercent } = calculatePnL(totalCurrentValue, totalInvested);

  // Pie chart data
  const pieData = enrichedAssets
    .filter((a) => a.currentValue > 0)
    .map((a) => ({
      name: a.coinSymbol.toUpperCase(),
      value: a.currentValue,
      percent: totalCurrentValue > 0 ? ((a.currentValue / totalCurrentValue) * 100).toFixed(1) : '0',
    }));

  return (
    <div className="page-container">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-black text-white">My Portfolio</h1>
          <p className="text-gray-400 mt-1">Track your crypto investments</p>
        </div>
        <button onClick={() => setShowAddModal(true)} className="btn-primary gap-2">
          <RiAddLine />
          Add Asset
        </button>
      </div>

      {assets.length === 0 ? (
        <EmptyState
          icon="💼"
          title="Portfolio is empty"
          description="Start tracking your crypto investments by adding your first asset."
          actionLabel="Add Your First Asset"
          onAction={() => setShowAddModal(true)}
        />
      ) : (
        <>
          {/* Stats cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {[
              { label: 'Total Value', value: `$${totalCurrentValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, color: 'text-white' },
              { label: 'Total Invested', value: `$${totalInvested.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, color: 'text-gray-300' },
              { label: 'Total P&L', value: `${totalPnL >= 0 ? '+' : ''}$${Math.abs(totalPnL).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, color: totalPnL >= 0 ? 'text-success' : 'text-danger' },
              { label: 'P&L %', value: `${totalPnLPercent >= 0 ? '+' : ''}${totalPnLPercent.toFixed(2)}%`, color: totalPnLPercent >= 0 ? 'text-success' : 'text-danger' },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-5"
              >
                <p className="stat-label">{stat.label}</p>
                <p className={`stat-value ${stat.color} font-mono`}>{stat.value}</p>
              </motion.div>
            ))}
          </div>

          {/* Chart + Table */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Allocation chart */}
            <div className="glass-card p-5">
              <h2 className="text-white font-semibold mb-4 flex items-center gap-2">
                <RiPieChartLine /> Allocation
              </h2>
              {pieData.length > 0 ? (
                <ResponsiveContainer width="100%" height={260}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={index} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value) => [`$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, 'Value']}
                      contentStyle={{ background: '#1E293B', border: '1px solid #2D3F55', borderRadius: '12px' }}
                      labelStyle={{ color: '#fff' }}
                    />
                    <Legend
                      formatter={(value, entry) => (
                        <span className="text-gray-300 text-xs">
                          {value} ({entry.payload.percent}%)
                        </span>
                      )}
                    />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-64 flex items-center justify-center text-gray-500 text-sm">
                  No data for chart
                </div>
              )}
            </div>

            {/* Assets table */}
            <div className="lg:col-span-2 glass-card overflow-hidden">
              <div className="p-5 border-b border-card-border">
                <h2 className="text-white font-semibold">Assets ({assets.length})</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="crypto-table">
                  <thead>
                    <tr>
                      <th>Asset</th>
                      <th className="text-right">Qty</th>
                      <th className="text-right">Price</th>
                      <th className="text-right hidden sm:table-cell">Avg Buy</th>
                      <th className="text-right">Value</th>
                      <th className="text-right">P&L</th>
                      <th className="w-12"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {enrichedAssets.map((asset) => (
                      <tr key={asset.coinId} className="border-b border-card-border/50 hover:bg-primary-800/40">
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-3">
                            {asset.coinImage && (
                              <img src={asset.coinImage} alt={asset.coinName} className="w-8 h-8 rounded-full" />
                            )}
                            <div>
                              <p className="text-white font-medium text-sm">{asset.coinName}</p>
                              <p className="text-gray-500 text-xs uppercase">{asset.coinSymbol}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-right">
                          <span className="text-gray-300 font-mono text-sm">
                            {asset.quantity.toLocaleString(undefined, { maximumFractionDigits: 8 })}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-right">
                          <span className="text-white font-mono text-sm">
                            ${asset.livePrice?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-right hidden sm:table-cell">
                          <span className="text-gray-400 font-mono text-sm">
                            ${asset.avgBuyPrice?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-right">
                          <span className="text-white font-mono text-sm font-medium">
                            ${asset.currentValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-right">
                          <div>
                            <p className={`font-mono text-sm font-medium ${asset.pnl >= 0 ? 'text-success' : 'text-danger'}`}>
                              {asset.pnl >= 0 ? '+' : ''}${Math.abs(asset.pnl).toFixed(2)}
                            </p>
                            <p className={`font-mono text-xs ${asset.pnlPercent >= 0 ? 'text-success' : 'text-danger'}`}>
                              {asset.pnlPercent >= 0 ? '+' : ''}{asset.pnlPercent.toFixed(2)}%
                            </p>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <button
                            onClick={() => setDeleteTarget(asset.coinId)}
                            className="p-1.5 rounded-lg text-gray-500 hover:text-danger hover:bg-danger/10 transition-all"
                          >
                            <RiDeleteBinLine className="text-sm" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Add modal */}
      <AnimatePresence>
        {showAddModal && <AddAssetModal onClose={() => setShowAddModal(false)} />}
      </AnimatePresence>

      {/* Confirm delete */}
      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => { removeAsset.mutate(deleteTarget); setDeleteTarget(null); }}
        title="Remove Asset"
        message="Remove this asset from your portfolio? All transaction history will be lost."
        confirmText="Remove"
        isLoading={removeAsset.isPending}
      />
    </div>
  );
}

export default Portfolio;
