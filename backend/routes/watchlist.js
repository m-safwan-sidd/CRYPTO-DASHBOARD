const express = require('express');
const router = express.Router();
const {
  getWatchlist,
  addToWatchlist,
  removeFromWatchlist,
  checkWatchlist,
} = require('../controllers/watchlistController');
const { protect } = require('../middlewares/auth');

router.use(protect);

router.route('/').get(getWatchlist).post(addToWatchlist);
router.get('/check/:coinId', checkWatchlist);
router.delete('/:coinId', removeFromWatchlist);

module.exports = router;
