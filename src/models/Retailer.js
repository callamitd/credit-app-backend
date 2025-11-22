const mongoose = require('mongoose');

const retailerSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    shopName: {
        type: String,
        required: true,
    },
    mobile: {
        type: String,
        required: true,
        unique: true,
    },
    address: {
        type: String,
        required: true,
    },
    gstin: {
        type: String,
    },
    aadhaar: {
        type: String,
        validate: {
            validator: function (v) {
                return v == null || v === '' || /^X{8}\d{4}$/.test(v);
            },
            message: 'Aadhaar must be stored in masked format (XXXXXXXX1234).'
        }
    },
    photoUrl: {
        type: String,
    },
    location: {
        latitude: Number,
        longitude: Number,
    },
    // Privacy & Consent Fields
    consentObtained: {
        type: Boolean,
        required: [true, 'Explicit consent is required for processing biometric data.'],
    },
    consentDate: {
        type: Date,
    },
    dataRetentionDate: {
        type: Date,
        index: true, // Index for efficient expiration queries
    },
    // Sensitive Data - Encrypted/Protected storage recommended in production
    faceEmbedding: {
        type: [Number], // Vector embedding for face matching
        select: false, // Do not return by default
    },
    creditLimit: {
        type: Number,
        default: 50000,
    },
    outstandingBalance: {
        type: Number,
        default: 0,
    },
    isFlagged: {
        type: Boolean,
        default: false,
    },
    registeredBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Retailer', retailerSchema);
