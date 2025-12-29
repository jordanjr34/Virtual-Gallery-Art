const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  bio: { type: String },
  profileImage: { type: String },
  role: { type: String, enum: ['artist', 'user'], default: 'user' }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);