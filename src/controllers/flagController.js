const Flag = require('../models/Flag');
const Retailer = require('../models/Retailer');

// @desc    Create a flag
// @route   POST /api/flags
// @access  Private
exports.createFlag = async (req, res) => {
    try {
        const { retailerId, reason, notes, evidenceUrl, publishToNetwork } = req.body;

        const retailer = await Retailer.findById(retailerId);
        if (!retailer) {
            return res.status(404).json({ message: 'Retailer not found' });
        }

        const flag = await Flag.create({
            retailer: retailerId,
            reason,
            notes,
            evidenceUrl,
            status: publishToNetwork ? 'pending_review' : 'unpublished',
            reportedBy: req.user._id,
        });

        // Optionally update retailer status immediately if needed, 
        // but typically this happens after admin review.
        // For now, we'll mark isFlagged as true if published.
        if (publishToNetwork) {
            retailer.isFlagged = true;
            await retailer.save();
        }

        res.status(201).json(flag);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all flags
// @route   GET /api/flags
// @access  Private (Admin)
exports.getFlags = async (req, res) => {
    try {
        const flags = await Flag.find().populate('retailer', 'name shopName').populate('reportedBy', 'name');
        res.json(flags);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update flag status
// @route   PATCH /api/flags/:id
// @access  Private (Admin)
exports.updateFlagStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const flag = await Flag.findById(req.params.id);

        if (!flag) {
            return res.status(404).json({ message: 'Flag not found' });
        }

        flag.status = status;
        await flag.save();

        // Update retailer status based on flag
        const retailer = await Retailer.findById(flag.retailer);
        if (status === 'published') {
            retailer.isFlagged = true;
        } else if (status === 'rejected' || status === 'unpublished') {
            // Check if there are other active flags before unflagging
            const activeFlags = await Flag.countDocuments({
                retailer: flag.retailer,
                status: 'published',
                _id: { $ne: flag._id }
            });

            if (activeFlags === 0) {
                retailer.isFlagged = false;
            }
        }
        await retailer.save();

        res.json(flag);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
