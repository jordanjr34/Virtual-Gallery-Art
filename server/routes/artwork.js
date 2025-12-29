const express = require('express');
const multer = require('multer');
const Artwork = require('../models/Artwork');
const Comment = require('../models/Comment');
const auth = require('../middleware/auth');

const router = express.Router();

// Multer setup for image uploads (disk storage, can be customized)
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

// GET all artworks (paginated)
router.get('/', async (req, res) => {
  const { page = 1, limit = 12 } = req.query;
  try {
    const artworks = await Artwork.find()
      .populate('artistId', 'username')
      .skip((page - 1) * limit)
      .limit(Number(limit));
    const count = await Artwork.countDocuments();
    res.json({ artworks, total: count });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET single artwork by ID
router.get('/:id', async (req, res) => {
  try {
    const artwork = await Artwork.findById(req.params.id)
      .populate('artistId', 'username')
      .populate({ path: 'comments', populate: { path: 'userId', select: 'username' } });
    if (!artwork) return res.status(404).json({ message: 'Artwork not found' });
    res.json(artwork);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// SEARCH artworks
router.get('/search', async (req, res) => {
  const { query } = req.query;
  try {
    const artworks = await Artwork.find({
      $or: [
        { title: { $regex: query, $options: 'i' } },
        // Join with artist username if needed
      ]
    }).populate('artistId', 'username');
    res.json(artworks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST create artwork (artist only)
router.post('/', auth, upload.single('image'), async (req, res) => {
  try {
    if (req.user.role !== 'artist') return res.status(403).json({ message: 'Only artists can upload artwork' });
    const { title, description, price } = req.body;
    const image = req.file ? req.file.path : '';
    const artwork = new Artwork({
      title, description, image, price, artistId: req.user.id, likes: [], comments: []
    });
    await artwork.save();
    res.status(201).json(artwork);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT update artwork (artist only)
router.put('/:id', auth, async (req, res) => {
  try {
    const artwork = await Artwork.findById(req.params.id);
    if (!artwork) return res.status(404).json({ message: 'Artwork not found' });
    if (artwork.artistId.toString() !== req.user.id) return res.status(403).json({ message: 'Not authorized' });
    Object.assign(artwork, req.body);
    await artwork.save();
    res.json(artwork);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE artwork (artist/admin only)
router.delete('/:id', auth, async (req, res) => {
  try {
    const artwork = await Artwork.findById(req.params.id);
    if (!artwork) return res.status(404).json({ message: 'Artwork not found' });
    if (artwork.artistId.toString() !== req.user.id && req.user.role !== 'admin') return res.status(403).json({ message: 'Not authorized' });
    await artwork.remove();
    res.json({ message: 'Artwork deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST comment
router.post('/:id/comments', auth, async (req, res) => {
  try {
    const { text } = req.body;
    const comment = new Comment({ userId: req.user.id, artworkId: req.params.id, text });
    await comment.save();
    // Add comment to artwork
    await Artwork.findByIdAndUpdate(req.params.id, { $push: { comments: comment._id } });
    res.status(201).json(comment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE comment (author/admin only)
router.delete('/:id/comments/:commentId', auth, async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.commentId);
    if (!comment) return res.status(404).json({ message: 'Comment not found' });
    if (comment.userId.toString() !== req.user.id && req.user.role !== 'admin') return res.status(403).json({ message: 'Not authorized' });
    await comment.remove();
    await Artwork.findByIdAndUpdate(req.params.id, { $pull: { comments: comment._id } });
    res.json({ message: 'Comment deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST like
router.post('/:id/like', auth, async (req, res) => {
  try {
    const artwork = await Artwork.findByIdAndUpdate(
      req.params.id,
      { $addToSet: { likes: req.user.id } },
      { new: true }
    );
    res.json(artwork);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST unlike
router.post('/:id/unlike', auth, async (req, res) => {
  try {
    const artwork = await Artwork.findByIdAndUpdate(
      req.params.id,
      { $pull: { likes: req.user.id } },
      { new: true }
    );
    res.json(artwork);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
