const cryptoService = require('../services/cryptoService');
const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/ErrorResponse');

/**
 * @desc    Get global market data
 * @route   GET /api/crypto/global
 * @access  Public
 */
exports.getGlobalData = asyncHandler(async (req, res) => {
  const data = await cryptoService.getGlobalData();
  res.status(200).json({ success: true, data });
});

/**
 * @desc    Get coins with market data
 * @route   GET /api/crypto/markets
 * @access  Public
 */
exports.getCoinsMarkets = asyncHandler(async (req, res) => {
  const {
    currency = 'usd',
    page = 1,
    per_page = 100,
    order = 'market_cap_desc',
    ids,
    category,
  } = req.query;

  const data = await cryptoService.getCoinsMarkets({
    vs_currency: currency,
    page: parseInt(page),
    per_page: Math.min(parseInt(per_page), 250),
    order,
    ids,
    category,
    sparkline: true,
    price_change_percentage: '1h,24h,7d',
  });

  res.status(200).json({ success: true, count: data.length, data });
});

/**
 * @desc    Get single coin details
 * @route   GET /api/crypto/coins/:id
 * @access  Public
 */
exports.getCoinDetails = asyncHandler(async (req, res, next) => {
  try {
    const data = await cryptoService.getCoinDetails(req.params.id);
    res.status(200).json({ success: true, data });
  } catch (error) {
    if (error.response?.status === 404) {
      return next(new ErrorResponse(`Coin '${req.params.id}' not found`, 404));
    }
    throw error;
  }
});

/**
 * @desc    Get coin price chart
 * @route   GET /api/crypto/coins/:id/chart
 * @access  Public
 */
exports.getCoinChart = asyncHandler(async (req, res) => {
  const { currency = 'usd', days = '7' } = req.query;
  const data = await cryptoService.getCoinChart(req.params.id, currency, days);
  res.status(200).json({ success: true, data });
});

/**
 * @desc    Get coin OHLC data
 * @route   GET /api/crypto/coins/:id/ohlc
 * @access  Public
 */
exports.getCoinOHLC = asyncHandler(async (req, res) => {
  const { currency = 'usd', days = '7' } = req.query;
  const data = await cryptoService.getCoinOHLC(req.params.id, currency, parseInt(days));
  res.status(200).json({ success: true, data });
});

/**
 * @desc    Get trending coins
 * @route   GET /api/crypto/trending
 * @access  Public
 */
exports.getTrendingCoins = asyncHandler(async (req, res) => {
  const data = await cryptoService.getTrendingCoins();
  res.status(200).json({ success: true, data });
});

/**
 * @desc    Search coins
 * @route   GET /api/crypto/search
 * @access  Public
 */
exports.searchCoins = asyncHandler(async (req, res, next) => {
  const { q } = req.query;
  if (!q || q.trim().length < 1) {
    return next(new ErrorResponse('Search query is required', 400));
  }
  const data = await cryptoService.searchCoins(q.trim());
  res.status(200).json({ success: true, data });
});

/**
 * @desc    Get Fear & Greed Index
 * @route   GET /api/crypto/fear-greed
 * @access  Public
 */
exports.getFearAndGreed = asyncHandler(async (req, res) => {
  const data = await cryptoService.getFearAndGreed();
  res.status(200).json({ success: true, data });
});

/**
 * @desc    Get top exchanges
 * @route   GET /api/crypto/exchanges
 * @access  Public
 */
exports.getExchanges = asyncHandler(async (req, res) => {
  const { page = 1 } = req.query;
  const data = await cryptoService.getExchanges(parseInt(page));
  res.status(200).json({ success: true, count: data.length, data });
});

/**
 * @desc    Get simple price for multiple coins
 * @route   GET /api/crypto/prices
 * @access  Public
 */
exports.getSimplePrices = asyncHandler(async (req, res, next) => {
  const { ids, currencies = 'usd' } = req.query;
  if (!ids) return next(new ErrorResponse('Coin IDs are required', 400));
  const data = await cryptoService.getSimplePrice(ids, currencies);
  res.status(200).json({ success: true, data });
});
