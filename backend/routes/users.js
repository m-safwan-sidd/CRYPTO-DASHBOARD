const express = require('express');
const router = express.Router();
const {
  getProfile,
  updateProfile,
  uploadAvatar,
  updatePreferences,
  deleteAccount,
  getAllUsers,
  toggleUserStatus,
} = require('../controllers/userController');
const { protect, authorize } = require('../middlewares/auth');
const upload = require('../middlewares/upload');

router.use(protect); // All user routes require auth

router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.post('/avatar', upload.single('avatar'), uploadAvatar);
router.put('/preferences', updatePreferences);
router.delete('/account', deleteAccount);

// Admin routes
router.get('/', authorize('admin'), getAllUsers);
router.patch('/:id/toggle', authorize('admin'), toggleUserStatus);

module.exports = router;
