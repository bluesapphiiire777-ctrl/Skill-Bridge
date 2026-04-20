const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');
const multer = require('multer');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const cloudinary = require('cloudinary').v2;

// Cloudinary configuration (this should be in a separate config file, but putting here for now)
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'skillbridge-profiles',
        allowed_formats: ['jpg', 'png', 'jpeg'],
    },
});

const upload = multer({ storage: storage });

// @route   GET /api/users/profile
// @desc    Get current user profile
router.get('/profile', auth, async (req, res) => {
    res.json({ success: true, user: req.user });
});

// @route   PUT /api/users/profile
// @desc    Update user profile
router.put('/profile', auth, async (req, res) => {
    try {
        const { name, bio, skills, location } = req.body;
        const user = req.user;

        if (name) user.name = name;
        if (bio) user.bio = bio;
        if (skills) user.skills = skills;
        if (location) user.location = location;

        await user.save();
        res.json({ success: true, user });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// @route   POST /api/users/profile-photo
// @desc    Update profile photo
router.post('/profile-photo', [auth, upload.single('photo')], async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, message: 'No file uploaded' });
        }

        const user = req.user;
        user.profilePhoto = req.file.path; // Cloudinary URL
        await user.save();

        res.json({
            success: true,
            message: 'Profile photo updated successfully',
            profilePhoto: user.profilePhoto
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

module.exports = router;
