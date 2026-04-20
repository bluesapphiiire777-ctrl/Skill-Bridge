const mongoose = require('mongoose');

const jobPostSchema = new mongoose.Schema({
    title: { type: String, required: true },
    employer: { type: String, required: true },
    description: { type: String, required: true },
    skills: [{ type: String }],
    location: { type: String, required: true },
    budget: { type: String, required: true },
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    createdAt: { type: Date, default: Date.now },
    approvedAt: { type: Date }
});

module.exports = mongoose.model('JobPost', jobPostSchema);
