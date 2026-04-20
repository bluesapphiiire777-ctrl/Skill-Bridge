const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Session = require('../models/Session');

// Create a new session
router.post('/', auth, async (req, res) => {
    try {
        const session = new Session({
            ...req.body,
            userId: req.user._id,
            participants: [req.user._id],
            status: 'upcoming'
        });
        await session.save();
        res.status(201).json({ success: true, session });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Join a session
router.post('/:id/join', auth, async (req, res) => {
    try {
        const session = await Session.findById(req.params.id);
        if (!session) return res.status(404).json({ success: false, message: 'Not found' });

        if (session.participants.includes(req.user._id)) {
            return res.status(400).json({ success: false, message: 'Already joined' });
        }

        session.participants.push(req.user._id);
        await session.save();

        res.json({ success: true, session });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Get upcoming sessions
router.get('/upcoming', async (req, res) => {
    try {
        const sessions = await Session.find({ status: 'upcoming' }).populate('userId', 'name profilePhoto');
        res.json({ success: true, sessions });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

module.exports = router;
