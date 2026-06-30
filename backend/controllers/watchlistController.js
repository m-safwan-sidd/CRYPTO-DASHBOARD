const Watchlist = require('../models/Watchlist');
const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/ErrorResponse');

/**
 * @desc    Get user watchlist
 * @route   GET /api/watchlist
 * @access  Private
 */
exports.getWatchlist = asyncHandler(async (req, res) => {
  let watchlist = await Watchlist.findOne({ user: req.user.id });
  if (!watchlist) {
    watchlist = await Watchlist.create({ user: req.user.id, coins: [] });
  }
  res.status(200).json({ success: true, watchlist });
});

/**
 * @desc    Add coin to watchlist
 * @route   POST /api/watchlist
 * @access  Private
 */
exports.addToWatchlist = asyncHandler(async (req, res, next) => {
  const { coinId, coinSymbol, coinName, coinImage } = req.body;

  let watchlist = await Watchlist.findOne({ user: req.user.id });
  if (!watchlist) {
    watchlist = await Watchlist.create({ user: req.user.id, coins: [] });
  }

  // Check if already in watchlist
  const exists = watchlist.coins.some((c) => c.coinId === coinId);
  if (exists) {
    return next(new ErrorResponse('Coin already in watchlist', 400));
  }

  if (watchlist.coins.length >= 100) {
    return next(new ErrorResponse('Watchlist limit reached (100 coins)', 400));
  }

  watchlist.coins.push({ coinId, coinSymbol, coinName, coinImage });
  await watchlist.save();

  res.status(201).json({ success: true, message: 'Added to watchlist', watchlist });
});

/**
 * @desc    Remove coin from watchlist
 * @route   DELETE /api/watchlist/:coinId
 * @access  Private
 */
exports.removeFromWatchlist = asyncHandler(async (req, res, next) => {
  const watchlist = await Watchlist.findOne({ user: req.user.id });
  if (!watchlist) return next(new ErrorResponse('Watchlist not found', 404));

  const coinIdx = watchlist.coins.findIndex((c) => c.coinId === req.params.coinId);
  if (coinIdx < 0) return next(new ErrorResponse('Coin not in watchlist', 404));

  watchlist.coins.splice(coinIdx, 1);
  await watchlist.save();

  res.status(200).json({ success: true, message: 'Removed from watchlist', watchlist });
});

/**
 * @desc    Check if coin is in watchlist
 * @route   GET /api/watchlist/check/:coinId
 * @access  Private
 */
exports.checkWatchlist = asyncHandler(async (req, res) => {
  const watchlist = await Watchlist.findOne({ user: req.user.id });
  const isWatched = watchlist
    ? watchlist.coins.some((c) => c.coinId === req.params.coinId)
    : false;

  res.status(200).json({ success: true, isWatched });
});
