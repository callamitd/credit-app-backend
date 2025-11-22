const Transaction = require('../models/Transaction');
const Retailer = require('../models/Retailer');

// @desc    Issue Goods
// @route   POST /api/transactions/issue
// @access  Private
exports.issueGoods = async (req, res) => {
    try {
        const { retailerId, items, quantity, amount, expectedRepaymentDate, notes } = req.body;

        const retailer = await Retailer.findById(retailerId);
        if (!retailer) {
            return res.status(404).json({ message: 'Retailer not found' });
        }

        const transaction = await Transaction.create({
            retailer: retailerId,
            type: 'issue',
            items,
            quantity,
            amount,
            expectedRepaymentDate,
            notes,
            createdBy: req.user._id,
        });

        // Update retailer balance
        retailer.outstandingBalance += Number(amount);
        await retailer.save();

        res.status(201).json(transaction);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Record Repayment
// @route   POST /api/transactions/repayment
// @access  Private
exports.recordRepayment = async (req, res) => {
    try {
        const { retailerId, amount, mode, transactionRef, notes } = req.body;

        const retailer = await Retailer.findById(retailerId);
        if (!retailer) {
            return res.status(404).json({ message: 'Retailer not found' });
        }

        if (Number(amount) > retailer.outstandingBalance) {
            return res.status(400).json({ message: 'Repayment amount cannot exceed outstanding balance' });
        }

        const transaction = await Transaction.create({
            retailer: retailerId,
            type: 'repayment',
            amount,
            mode,
            transactionRef,
            notes,
            createdBy: req.user._id,
        });

        // Update retailer balance
        retailer.outstandingBalance -= Number(amount);
        await retailer.save();

        res.status(201).json({
            transaction,
            remainingBalance: retailer.outstandingBalance,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get transactions for a retailer
// @route   GET /api/transactions/retailer/:id
// @access  Private
exports.getRetailerTransactions = async (req, res) => {
    try {
        const transactions = await Transaction.find({ retailer: req.params.id }).sort({ date: -1 });
        res.json(transactions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
