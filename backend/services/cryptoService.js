const axios = require('axios');
const NodeCache = require('node-cache');

// Cache with different TTLs
const cache = new NodeCache({ stdTTL: 60, checkperiod: 120 });

const COINGECKO_BASE = process.env.COINGECKO_BASE_URL || 'https://api.coingecko.com/api/v3';

const headers = process.env.COINGECKO_API_KEY
  ? { 'x-cg-demo-api-key': process.env.COINGECKO_API_KEY }
  : {};

/**
 * Generic cached GET request to CoinGecko
 */
const cachedGet = async (url, params = {}, ttl = 60) => {
  const cacheKey = `${url}:${JSON.stringify(params)}`;
  const cached = cache.get(cacheKey);
  if (cached) return cached;

  try {
    const response = await axios.get(`${COINGECKO_BASE}${url}`, {
      params,
      headers,
      timeout: 10000,
    });
    cache.set(cacheKey, response.data, ttl);
    return response.data;
  } catch (error) {
    // Return cached stale data if available
    const stale = cache.get(`stale:${cacheKey}`);
    if (stale) return stale;
    throw error;
  }
};

/**
 * Get global market data
 */
exports.getGlobalData = async () => {
  return cachedGet('/global', {}, 120);
};

/**
 * Get list of coins with market data
 */
exports.getCoinsMarkets = async (params = {}) => {
  const defaultParams = {
    vs_currency: 'usd',
    order: 'market_cap_desc',
    per_page: 100,
    page: 1,
    sparkline: true,
    price_change_percentage: '1h,24h,7d',
    ...params,
  };
  return cachedGet('/coins/markets', defaultParams, 60);
};

/**
 * Get specific coin details
 */
exports.getCoinDetails = async (coinId) => {
  return cachedGet(
    `/coins/${coinId}`,
    {
      localization: false,
      tickers: false,
      market_data: true,
      community_data: false,
      developer_data: false,
      sparkline: true,
    },
    120
  );
};

/**
 * Get coin market chart
 */
exports.getCoinChart = async (coinId, currency = 'usd', days = 7) => {
  return cachedGet(
    `/coins/${coinId}/market_chart`,
    { vs_currency: currency, days, interval: days <= 1 ? 'hourly' : 'daily' },
    300
  );
};

/**
 * Get trending coins
 */
exports.getTrendingCoins = async () => {
  return cachedGet('/search/trending', {}, 300);
};

/**
 * Search coins
 */
exports.searchCoins = async (query) => {
  return cachedGet('/search', { query }, 300);
};

/**
 * Get Fear & Greed Index
 */
exports.getFearAndGreed = async () => {
  const cacheKey = 'fear_greed';
  const cached = cache.get(cacheKey);
  if (cached) return cached;

  try {
    const response = await axios.get('https://api.alternative.me/fng/?limit=30', {
      timeout: 8000,
    });
    cache.set(cacheKey, response.data, 3600); // 1 hour
    return response.data;
  } catch (error) {
    return { data: [{ value: '50', value_classification: 'Neutral' }] };
  }
};

/**
 * Get top exchanges
 */
exports.getExchanges = async (page = 1) => {
  return cachedGet('/exchanges', { per_page: 20, page }, 600);
};

/**
 * Get coin OHLC data
 */
exports.getCoinOHLC = async (coinId, currency = 'usd', days = 7) => {
  return cachedGet(`/coins/${coinId}/ohlc`, { vs_currency: currency, days }, 300);
};

/**
 * Get simple price for multiple coins
 */
exports.getSimplePrice = async (ids, currencies = 'usd') => {
  return cachedGet(
    '/simple/price',
    { ids: Array.isArray(ids) ? ids.join(',') : ids, vs_currencies: currencies, include_24hr_change: true },
    60
  );
};

/**
 * Get coins list (for converter/search)
 */
exports.getCoinsList = async () => {
  return cachedGet('/coins/list', {}, 3600);
};
