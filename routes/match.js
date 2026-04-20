const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Match = require('../models/Match');
const JobPost = require('../models/JobPost');
const SkillCard = require('../models/SkillCard');

// Create a new match
router.post('/', auth, async (req, res) => {
    try {
        const { skillCardId, jobPostId } = req.body;
        
        const skillCard = await SkillCard.findById(skillCardId);
        const jobPost = await JobPost.findById(jobPostId);

        if (!skillCard || !jobPost) {
            return res.status(404).json({ success: false, message: 'Skill Card or Job Post not found' });
        }

        const match = new Match({
            skillCardId,
            jobPostId,
            talentId: skillCard.userId,
            employerId: jobPost.userId,
            status: 'matched'
        });

        await match.save();
        res.status(201).json({ success: true, match });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Get user's matches (either as talent or employer)
router.get('/my', auth, async (req, res) => {
    try {
        const matches = await Match.find({
            $or: [{ talentId: req.user._id }, { employerId: req.user._id }]
        })
        .populate('skillCardId')
        .populate('jobPostId')
        .populate('talentId', 'name profilePhoto')
        .populate('employerId', 'name profilePhoto');

        res.json({ success: true, matches });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

module.exports = router;
