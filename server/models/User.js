import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, 'Username is required'],
    unique: true,
    trim: true,
    minlength: [3, 'Username must be at least 3 characters long'],
    maxlength: [30, 'Username cannot exceed 30 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters long']
  },
  likedSongs: [{
    songId: {
      type: String,
      required: true
    },
    songData: {
      id: String,
      name: String,
      title: String,
      artist_name: String,
      album_name: String,
      duration: Number,
      image: String,
      audio: String,
      stream_url: String,
      releasedate: String,
      tags: String,
      genre: String,
      play_count: Number,
      favorite_count: Number,
      user: {
        name: String,
        handle: String,
        profile_picture: String
      }
    },
    likedAt: {
      type: Date,
      default: Date.now
    }
  }],
  resetPasswordToken: String,
  resetPasswordExpires: Date,
  avatar: {
    type: String,
    default: function() {
      return this.username.charAt(0).toUpperCase();
    }
  }
}, {
  timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Get user's liked songs
userSchema.methods.getLikedSongs = function() {
  return this.likedSongs.map(item => item.songData);
};

// Add song to liked songs
userSchema.methods.addLikedSong = function(songId, songData) {
  const existingIndex = this.likedSongs.findIndex(item => item.songId === songId);
  
  if (existingIndex === -1) {
    this.likedSongs.push({ songId, songData });
    return true; // Song added
  }
  return false; // Song already exists
};

// Remove song from liked songs
userSchema.methods.removeLikedSong = function(songId) {
  const initialLength = this.likedSongs.length;
  this.likedSongs = this.likedSongs.filter(item => item.songId !== songId);
  return this.likedSongs.length < initialLength; // Returns true if song was removed
};

// Check if song is liked
userSchema.methods.isSongLiked = function(songId) {
  return this.likedSongs.some(item => item.songId === songId);
};

export default mongoose.model('User', userSchema);