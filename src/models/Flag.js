const mongoose = require('mongoose');

const flagSchema = new mongoose.Schema({
    retailer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Retailer',
        required: true,
    },
    reason: {
        type: String,
        required: true,
        enum: ['Non-payment', 'Fraud', 'Abusive Behavior', 'Other'],
    },
    notes: {
        type: String,
    },
    evidenceUrl: {
        type: String,
    },
    status: {
        type: String,
        enum: ['pending_review', 'published', 'unpublished', 'rejected'],
        default: 'pending_review',
    },
    reportedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Flag', flagSchema);
