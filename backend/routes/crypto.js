const express = require('express');
const router = express.Router();
const {
  getGlobalData,
  getCoinsMarkets,
  getCoinDetails,
  getCoinChart,
  getCoinOHLC,
  getTrendingCoins,
  searchCoins,
  getFearAndGreed,
  getExchanges,
  getSimplePrices,
} = require('../controllers/cryptoController');

router.get('/global', getGlobalData);
router.get('/markets', getCoinsMarkets);
router.get('/trending', getTrendingCoins);
router.get('/search', searchCoins);
router.get('/fear-greed', getFearAndGreed);
router.get('/exchanges', getExchanges);
router.get('/prices', getSimplePrices);
router.get('/coins/:id', getCoinDetails);
router.get('/coins/:id/chart', getCoinChart);
router.get('/coins/:id/ohlc', getCoinOHLC);

module.exports = router;
