const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
    retailer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Retailer',
        required: true,
    },
    type: {
        type: String,
        enum: ['issue', 'repayment'],
        required: true,
    },
    amount: {
        type: Number,
        required: true,
    },
    items: {
        type: String, // For 'issue' type
    },
    quantity: {
        type: Number, // For 'issue' type
    },
    expectedRepaymentDate: {
        type: Date, // For 'issue' type
    },
    mode: {
        type: String, // For 'repayment' type: Cash, UPI, Bank
    },
    transactionRef: {
        type: String, // For 'repayment' type
    },
    notes: {
        type: String,
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    },
    date: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Transaction', transactionSchema);
