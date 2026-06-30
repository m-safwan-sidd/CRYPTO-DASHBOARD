const express = require('express');
const router = express.Router();
const {
  getPortfolio,
  addAsset,
  updateAsset,
  removeAsset,
  clearPortfolio,
} = require('../controllers/portfolioController');
const { protect } = require('../middlewares/auth');

router.use(protect);

router.route('/').get(getPortfolio).delete(clearPortfolio);
router.post('/assets', addAsset);
router.route('/assets/:coinId').put(updateAsset).delete(removeAsset);

module.exports = router;
