import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { cryptoApi, portfolioApi, watchlistApi, alertApi } from '../services/cryptoApi';
import { toast } from 'react-toastify';

// Query keys
export const QUERY_KEYS = {
  GLOBAL: ['crypto', 'global'],
  MARKETS: (params) => ['crypto', 'markets', params],
  COIN: (id) => ['crypto', 'coin', id],
  CHART: (id, params) => ['crypto', 'chart', id, params],
  TRENDING: ['crypto', 'trending'],
  FEAR_GREED: ['crypto', 'fear-greed'],
  EXCHANGES: (page) => ['crypto', 'exchanges', page],
  PORTFOLIO: ['portfolio'],
  WATCHLIST: ['watchlist'],
  ALERTS: ['alerts'],
  NEWS: (params) => ['news', params],
};

// Global market data
export const useGlobalData = (options = {}) => {
  return useQuery({
    queryKey: QUERY_KEYS.GLOBAL,
    queryFn: () => cryptoApi.getGlobalData().then((r) => r.data.data),
    staleTime: 2 * 60 * 1000,
    refetchInterval: 2 * 60 * 1000,
    ...options,
  });
};

// Markets list
export const useMarkets = (params = {}, options = {}) => {
  return useQuery({
    queryKey: QUERY_KEYS.MARKETS(params),
    queryFn: () => cryptoApi.getMarkets(params).then((r) => r.data.data),
    staleTime: 60 * 1000,
    refetchInterval: 60 * 1000,
    ...options,
  });
};

// Single coin
export const useCoin = (id, options = {}) => {
  return useQuery({
    queryKey: QUERY_KEYS.COIN(id),
    queryFn: () => cryptoApi.getCoinDetails(id).then((r) => r.data.data),
    staleTime: 2 * 60 * 1000,
    enabled: !!id,
    ...options,
  });
};

// Coin chart
export const useCoinChart = (id, params = {}, options = {}) => {
  return useQuery({
    queryKey: QUERY_KEYS.CHART(id, params),
    queryFn: () => cryptoApi.getCoinChart(id, params).then((r) => r.data.data),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
    ...options,
  });
};

// Trending
export const useTrending = (options = {}) => {
  return useQuery({
    queryKey: QUERY_KEYS.TRENDING,
    queryFn: () => cryptoApi.getTrending().then((r) => r.data.data),
    staleTime: 5 * 60 * 1000,
    ...options,
  });
};

// Fear & Greed
export const useFearAndGreed = (options = {}) => {
  return useQuery({
    queryKey: QUERY_KEYS.FEAR_GREED,
    queryFn: () => cryptoApi.getFearAndGreed().then((r) => r.data.data),
    staleTime: 60 * 60 * 1000,
    ...options,
  });
};

// Exchanges
export const useExchanges = (page = 1, options = {}) => {
  return useQuery({
    queryKey: QUERY_KEYS.EXCHANGES(page),
    queryFn: () => cryptoApi.getExchanges(page).then((r) => r.data.data),
    staleTime: 5 * 60 * 1000,
    ...options,
  });
};

// Portfolio
export const usePortfolio = (options = {}) => {
  return useQuery({
    queryKey: QUERY_KEYS.PORTFOLIO,
    queryFn: () => portfolioApi.getPortfolio().then((r) => r.data.portfolio),
    ...options,
  });
};

export const useAddAsset = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: portfolioApi.addAsset,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: QUERY_KEYS.PORTFOLIO });
      toast.success('Asset added to portfolio');
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed to add asset'),
  });
};

export const useRemoveAsset = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (coinId) => portfolioApi.removeAsset(coinId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: QUERY_KEYS.PORTFOLIO });
      toast.success('Asset removed');
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed to remove asset'),
  });
};

// Watchlist
export const useWatchlist = (options = {}) => {
  return useQuery({
    queryKey: QUERY_KEYS.WATCHLIST,
    queryFn: () => watchlistApi.getWatchlist().then((r) => r.data.watchlist),
    ...options,
  });
};

export const useAddToWatchlist = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: watchlistApi.addCoin,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: QUERY_KEYS.WATCHLIST });
      toast.success('Added to watchlist');
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed to add to watchlist'),
  });
};

export const useRemoveFromWatchlist = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (coinId) => watchlistApi.removeCoin(coinId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: QUERY_KEYS.WATCHLIST });
      toast.success('Removed from watchlist');
    },
    onError: () => toast.error('Failed to remove from watchlist'),
  });
};

// Alerts
export const useAlerts = (options = {}) => {
  return useQuery({
    queryKey: QUERY_KEYS.ALERTS,
    queryFn: () => alertApi.getAlerts().then((r) => r.data.alerts),
    ...options,
  });
};

export const useCreateAlert = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: alertApi.createAlert,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: QUERY_KEYS.ALERTS });
      toast.success('Price alert created');
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed to create alert'),
  });
};

export const useDeleteAlert = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => alertApi.deleteAlert(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: QUERY_KEYS.ALERTS });
      toast.success('Alert deleted');
    },
  });
};
