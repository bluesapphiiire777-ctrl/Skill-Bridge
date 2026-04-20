const mongoose = require('mongoose');

const skillCardSchema = new mongoose.Schema({
    talent: { type: String, required: true },
    title: { type: String, required: true },
    category: { type: String, enum: ['Technical', 'Creative', 'Labor', 'Education'], required: true },
    description: { type: String, required: true },
    availability: { type: String, required: true },
    location: { type: String, default: 'Local Area' },
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    createdAt: { type: Date, default: Date.now },
    approvedAt: { type: Date }
});

module.exports = mongoose.model('SkillCard', skillCardSchema);
