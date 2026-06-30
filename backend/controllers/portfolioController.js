const Portfolio = require('../models/Portfolio');
const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/ErrorResponse');

/**
 * @desc    Get user portfolio
 * @route   GET /api/portfolio
 * @access  Private
 */
exports.getPortfolio = asyncHandler(async (req, res) => {
  let portfolio = await Portfolio.findOne({ user: req.user.id });

  if (!portfolio) {
    portfolio = await Portfolio.create({ user: req.user.id });
  }

  res.status(200).json({ success: true, portfolio });
});

/**
 * @desc    Add asset to portfolio
 * @route   POST /api/portfolio/assets
 * @access  Private
 */
exports.addAsset = asyncHandler(async (req, res, next) => {
  const { coinId, coinSymbol, coinName, coinImage, quantity, priceAtPurchase, notes } = req.body;

  let portfolio = await Portfolio.findOne({ user: req.user.id });
  if (!portfolio) {
    portfolio = await Portfolio.create({ user: req.user.id });
  }

  const totalValue = quantity * priceAtPurchase;
  const transaction = { type: 'buy', quantity, priceAtTransaction: priceAtPurchase, totalValue, notes };

  // Check if coin already exists
  const existingAssetIdx = portfolio.assets.findIndex((a) => a.coinId === coinId);

  if (existingAssetIdx >= 0) {
    const asset = portfolio.assets[existingAssetIdx];
    const newTotalInvested = asset.totalInvested + totalValue;
    const newQuantity = asset.quantity + quantity;
    asset.avgBuyPrice = newTotalInvested / newQuantity;
    asset.quantity = newQuantity;
    asset.totalInvested = newTotalInvested;
    asset.transactions.push(transaction);
  } else {
    portfolio.assets.push({
      coinId,
      coinSymbol,
      coinName,
      coinImage,
      quantity,
      avgBuyPrice: priceAtPurchase,
      totalInvested: totalValue,
      transactions: [transaction],
    });
  }

  await portfolio.save();
  res.status(201).json({ success: true, message: 'Asset added', portfolio });
});

/**
 * @desc    Update asset in portfolio
 * @route   PUT /api/portfolio/assets/:coinId
 * @access  Private
 */
exports.updateAsset = asyncHandler(async (req, res, next) => {
  const portfolio = await Portfolio.findOne({ user: req.user.id });
  if (!portfolio) return next(new ErrorResponse('Portfolio not found', 404));

  const assetIdx = portfolio.assets.findIndex((a) => a.coinId === req.params.coinId);
  if (assetIdx < 0) return next(new ErrorResponse('Asset not found in portfolio', 404));

  const { quantity, priceAtPurchase, type = 'buy', notes } = req.body;
  const asset = portfolio.assets[assetIdx];
  const totalValue = quantity * priceAtPurchase;

  asset.transactions.push({
    type,
    quantity,
    priceAtTransaction: priceAtPurchase,
    totalValue,
    notes,
  });

  if (type === 'buy') {
    const newTotalInvested = asset.totalInvested + totalValue;
    const newQuantity = asset.quantity + quantity;
    asset.avgBuyPrice = newTotalInvested / newQuantity;
    asset.quantity = newQuantity;
    asset.totalInvested = newTotalInvested;
  } else {
    asset.quantity = Math.max(0, asset.quantity - quantity);
    if (asset.quantity === 0) {
      portfolio.assets.splice(assetIdx, 1);
    }
  }

  await portfolio.save();
  res.status(200).json({ success: true, message: 'Asset updated', portfolio });
});

/**
 * @desc    Remove asset from portfolio
 * @route   DELETE /api/portfolio/assets/:coinId
 * @access  Private
 */
exports.removeAsset = asyncHandler(async (req, res, next) => {
  const portfolio = await Portfolio.findOne({ user: req.user.id });
  if (!portfolio) return next(new ErrorResponse('Portfolio not found', 404));

  const assetIdx = portfolio.assets.findIndex((a) => a.coinId === req.params.coinId);
  if (assetIdx < 0) return next(new ErrorResponse('Asset not found', 404));

  portfolio.assets.splice(assetIdx, 1);
  await portfolio.save();

  res.status(200).json({ success: true, message: 'Asset removed', portfolio });
});

/**
 * @desc    Clear entire portfolio
 * @route   DELETE /api/portfolio
 * @access  Private
 */
exports.clearPortfolio = asyncHandler(async (req, res) => {
  await Portfolio.findOneAndUpdate(
    { user: req.user.id },
    { assets: [], totalInvested: 0 },
    { new: true }
  );
  res.status(200).json({ success: true, message: 'Portfolio cleared' });
});
