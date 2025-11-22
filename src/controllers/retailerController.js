const Retailer = require('../models/Retailer');

// @desc    Register a new retailer
// @route   POST /api/retailers
// @access  Private
exports.registerRetailer = async (req, res) => {
    try {
        const { name, shopName, mobile, address, gstin, aadhaar, photoUrl, location, consentObtained } = req.body;

        if (!consentObtained) {
            return res.status(400).json({ message: 'Explicit consent is required to register a retailer.' });
        }

        const retailerExists = await Retailer.findOne({ mobile });
        if (retailerExists) {
            return res.status(400).json({ message: 'Retailer already exists' });
        }

        // Ensure masking before storage (double safety)
        let storedAadhaar = aadhaar;
        if (aadhaar && /^\d{12}$/.test(aadhaar)) {
            storedAadhaar = 'XXXXXXXX' + aadhaar.slice(8);
        }

        // Calculate retention date (e.g., 90 days from now)
        const retentionDate = new Date();
        retentionDate.setDate(retentionDate.getDate() + 90);

        // Mock Face Embedding Generation (In real app, this comes from an ML model)
        const mockEmbedding = photoUrl ? Array(128).fill(0).map(() => Math.random()) : undefined;

        const retailer = await Retailer.create({
            name,
            shopName,
            mobile,
            address,
            gstin,
            aadhaar: storedAadhaar,
            photoUrl,
            location,
            consentObtained,
            consentDate: new Date(),
            dataRetentionDate: retentionDate,
            faceEmbedding: mockEmbedding,
            registeredBy: req.user._id,
        });

        res.status(201).json(retailer);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all retailers (Search)
// @route   GET /api/retailers
// @access  Private
exports.getRetailers = async (req, res) => {
    try {
        const keyword = req.query.query
            ? {
                $or: [
                    { name: { $regex: req.query.query, $options: 'i' } },
                    { shopName: { $regex: req.query.query, $options: 'i' } },
                    { mobile: { $regex: req.query.query, $options: 'i' } },
                ],
            }
            : {};

        const retailers = await Retailer.find({ ...keyword });
        res.json(retailers);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get retailer by ID
// @route   GET /api/retailers/:id
// @access  Private
exports.getRetailerById = async (req, res) => {
    try {
        const retailer = await Retailer.findById(req.params.id);

        if (retailer) {
            res.json(retailer);
        } else {
            res.status(404).json({ message: 'Retailer not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
// @desc    Search retailer by face (Mock)
// @route   POST /api/retailers/search/face
// @access  Private
exports.searchFace = async (req, res) => {
    try {
        // In a real app, we would process the image and match against a database.
        // For now, we'll return a mock match or no match based on a random chance or input.

        // Mocking a successful match for demo purposes
        // Mocking a successful match for demo purposes
        // Ensure we only match against records where retention period has not expired
        const retailers = await Retailer.find({
            dataRetentionDate: { $gt: new Date() }
        }).limit(1);

        if (retailers.length > 0) {
            res.json({
                match: true,
                confidence: 98.5,
                retailer: retailers[0]
            });
        } else {
            res.json({
                match: false,
                message: "No match found"
            });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
