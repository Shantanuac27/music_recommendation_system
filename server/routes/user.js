import express from 'express';
import User from '../models/User.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// @route   GET /api/user/liked-songs
// @desc    Get user's liked songs
// @access  Private
router.get('/liked-songs', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    
    res.json({
      success: true,
      likedSongs: user.getLikedSongs(),
      count: user.likedSongs.length
    });
  } catch (error) {
    console.error('Get liked songs error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching liked songs'
    });
  }
});

// @route   POST /api/user/toggle-like
// @desc    Toggle like status for a song
// @access  Private
router.post('/toggle-like', auth, async (req, res) => {
  try {
    const { songId, songData } = req.body;

    if (!songId || !songData) {
      return res.status(400).json({
        success: false,
        message: 'Song ID and song data are required'
      });
    }

    const user = await User.findById(req.user.userId);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    
    // Check if song is already liked
    const isLiked = user.isSongLiked(songId);
    
    if (isLiked) {
      // Remove from liked songs
      const removed = user.removeLikedSong(songId);
      if (removed) {
        await user.save();
        
        res.json({
          success: true,
          message: 'Song removed from liked songs',
          isLiked: false,
          likedSongs: user.likedSongs.map(item => item.songId),
          count: user.likedSongs.length
        });
      } else {
        res.status(400).json({
          success: false,
          message: 'Song was not in liked songs'
        });
      }
    } else {
      // Add to liked songs
      const added = user.addLikedSong(songId, songData);
      if (added) {
        await user.save();
        
        res.json({
          success: true,
          message: 'Song added to liked songs',
          isLiked: true,
          likedSongs: user.likedSongs.map(item => item.songId),
          count: user.likedSongs.length
        });
      } else {
        res.status(400).json({
          success: false,
          message: 'Song is already in liked songs'
        });
      }
    }

  } catch (error) {
    console.error('Toggle like error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while toggling like status'
    });
  }
});

// @route   PUT /api/user/profile
// @desc    Update user profile
// @access  Private
router.put('/profile', auth, async (req, res) => {
  try {
    const { username, email } = req.body;
    const userId = req.user.userId;

    // Find user
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Check if username or email is already taken by another user
    if (username && username !== user.username) {
      const existingUser = await User.findOne({ 
        username, 
        _id: { $ne: userId } 
      });
      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: 'Username already taken'
        });
      }
      user.username = username;
    }

    if (email && email !== user.email) {
      const existingUser = await User.findOne({ 
        email, 
        _id: { $ne: userId } 
      });
      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: 'Email already registered'
        });
      }
      user.email = email;
    }

    await user.save();

    res.json({
      success: true,
      message: 'Profile updated successfully',
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        avatar: user.avatar
      }
    });

  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating profile'
    });
  }
});

// @route   GET /api/user/stats
// @desc    Get user statistics
// @access  Private
router.get('/stats', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    
    res.json({
      success: true,
      stats: {
        totalLikedSongs: user.likedSongs.length,
        memberSince: user.createdAt,
        lastUpdated: user.updatedAt
      }
    });
  } catch (error) {
    console.error('Get user stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching user stats'
    });
  }
});

export default router;