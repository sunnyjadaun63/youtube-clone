const express = require('express');
const router = express.Router();
const {
  upload,
  uploadVideo,
  getAllVideos,
  getVideo,
  likeVideo,
  dislikeVideo,
  deleteVideo,
  getTrendingVideos,
  getRecommendedVideos,
  searchVideos,
} = require('../controllers/videoController');
const auth = require('../middleware/auth');
const roleCheck = require('../middleware/roleCheck');

// Public routes
router.get('/', getAllVideos);
router.get('/trending', getTrendingVideos);
router.get('/recommended', getRecommendedVideos);
router.get('/search', searchVideos);
router.get('/:id', getVideo);

// Protected routes
router.post('/upload', auth, roleCheck('Creator'), upload.fields([
  { name: 'video', maxCount: 1 },
  { name: 'thumbnail', maxCount: 1 }
]), uploadVideo);

router.put('/:id/like', auth, likeVideo);
router.put('/:id/dislike', auth, dislikeVideo);
router.delete('/:id', auth, deleteVideo);

module.exports = router;
