const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const SkillCard = require('../models/SkillCard');

// Create a new skill card
router.post('/', auth, async (req, res) => {
    try {
        const card = new SkillCard({
            ...req.body,
            userId: req.user._id,
            status: 'pending'
        });
        await card.save();
        res.status(201).json({ success: true, card });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Get all approved skill cards
router.get('/approved', async (req, res) => {
    try {
        const cards = await SkillCard.find({ status: 'approved' }).populate('userId', 'name profilePhoto');
        res.json({ success: true, cards });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Get user's own skill cards
router.get('/my', auth, async (req, res) => {
    try {
        const cards = await SkillCard.find({ userId: req.user._id });
        res.json({ success: true, cards });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Get all pending cards (Admin)
router.get('/pending', auth, async (req, res) => {
    try {
        if (req.user.role !== 'Volunteer') {
            return res.status(403).json({ success: false, message: 'Admin only' });
        }
        const cards = await SkillCard.find({ status: 'pending' }).populate('userId', 'name');
        res.json({ success: true, cards });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Approve/Reject a skill card (Admin)
router.patch('/:id/status', auth, async (req, res) => {
    try {
        if (req.user.role !== 'Volunteer') {
            return res.status(403).json({ success: false, message: 'Admin only' });
        }
        const { status } = req.body;
        const card = await SkillCard.findById(req.params.id);
        if (!card) return res.status(404).json({ success: false, message: 'Not found' });

        card.status = status;
        if (status === 'approved') card.approvedAt = new Date();
        await card.save();

        res.json({ success: true, card });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

module.exports = router;
