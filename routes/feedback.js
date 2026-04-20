const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Feedback = require('../models/Feedback');
const Match = require('../models/Match');

// Submit feedback for a match
router.post('/', auth, async (req, res) => {
    try {
        const { matchId, rating, comment } = req.body;
        
        const match = await Match.findById(matchId);
        if (!match) {
            return res.status(404).json({ success: false, message: 'Match not found' });
        }

        // Determine who the feedback is FOR (opposite of who is sending it)
        const to = match.talentId.toString() === req.user._id.toString() 
            ? match.employerId 
            : match.talentId;

        const feedback = new Feedback({
            matchId,
            rating,
            comment,
            from: req.user._id,
            to
        });

        await feedback.save();

        match.feedbackId = feedback._id;
        match.status = 'completed';
        await match.save();

        res.status(201).json({ success: true, feedback });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Get feedback for a specific user
router.get('/user/:userId', async (req, res) => {
    try {
        const feedback = await Feedback.find({ to: req.params.userId })
            .populate('from', 'name profilePhoto');
        res.json({ success: true, feedback });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

module.exports = router;
