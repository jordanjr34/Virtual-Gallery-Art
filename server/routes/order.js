const express = require('express');
const Order = require('../models/Order');
const Artwork = require('../models/Artwork');
const auth = require('../middleware/auth');

const router = express.Router();

// Create a new order
router.post('/create', auth, async (req, res) => {
  try {
    const { artworkId } = req.body;
    const artwork = await Artwork.findById(artworkId);
    if (!artwork) return res.status(404).json({ message: 'Artwork not found' });
    const order = new Order({
      artworkId,
      buyerId: req.user.id,
      price: artwork.price,
      status: 'pending',
      artistId: artwork.artistId
    });
    await order.save();
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get order history for a user
router.get('/user/:userId', auth, async (req, res) => {
  try {
    if (req.user.id !== req.params.userId && req.user.role !== 'admin') return res.status(403).json({ message: 'Not authorized' });
    const orders = await Order.find({ buyerId: req.params.userId }).populate('artworkId');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
