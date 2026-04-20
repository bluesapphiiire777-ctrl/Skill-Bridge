const mongoose = require('mongoose');

const matchSchema = new mongoose.Schema({
    skillCardId: { type: mongoose.Schema.Types.ObjectId, ref: 'SkillCard', required: true },
    jobPostId: { type: mongoose.Schema.Types.ObjectId, ref: 'JobPost', required: true },
    talentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    employerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status: { type: String, enum: ['matched', 'completed'], default: 'matched' },
    createdAt: { type: Date, default: Date.now },
    feedbackId: { type: mongoose.Schema.Types.ObjectId, ref: 'Feedback' }
});

module.exports = mongoose.model('Match', matchSchema);
