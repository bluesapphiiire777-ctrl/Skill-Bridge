const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const JobPost = require('../models/JobPost');

// Create a new job post
router.post('/', auth, async (req, res) => {
    try {
        const post = new JobPost({
            ...req.body,
            userId: req.user._id,
            status: 'pending'
        });
        await post.save();
        res.status(201).json({ success: true, post });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Get all approved job posts
router.get('/approved', async (req, res) => {
    try {
        const posts = await JobPost.find({ status: 'approved' }).populate('userId', 'name profilePhoto');
        res.json({ success: true, posts });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Get user's own job posts
router.get('/my', auth, async (req, res) => {
    try {
        const posts = await JobPost.find({ userId: req.user._id });
        res.json({ success: true, posts });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Get all pending posts (Admin)
router.get('/pending', auth, async (req, res) => {
    try {
        if (req.user.role !== 'Volunteer') {
            return res.status(403).json({ success: false, message: 'Admin only' });
        }
        const posts = await JobPost.find({ status: 'pending' }).populate('userId', 'name');
        res.json({ success: true, posts });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Approve/Reject a job post (Admin)
router.patch('/:id/status', auth, async (req, res) => {
    try {
        if (req.user.role !== 'Volunteer') {
            return res.status(403).json({ success: false, message: 'Admin only' });
        }
        const { status } = req.body;
        const post = await JobPost.findById(req.params.id);
        if (!post) return res.status(404).json({ success: false, message: 'Not found' });

        post.status = status;
        if (status === 'approved') post.approvedAt = new Date();
        await post.save();

        res.json({ success: true, post });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

module.exports = router;
