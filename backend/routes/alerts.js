const express = require('express');
const router = express.Router();
const { getAlerts, createAlert, deleteAlert, toggleAlert } = require('../controllers/alertController');
const { protect } = require('../middlewares/auth');

router.use(protect);

router.route('/').get(getAlerts).post(createAlert);
router.route('/:id').delete(deleteAlert);
router.patch('/:id/toggle', toggleAlert);

module.exports = router;
