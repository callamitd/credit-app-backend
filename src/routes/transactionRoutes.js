const express = require('express');
const router = express.Router();
const { issueGoods, recordRepayment, getRetailerTransactions } = require('../controllers/transactionController');
const { protect } = require('../middleware/authMiddleware');

/**
 * @swagger
 * tags:
 *   name: Transactions
 *   description: Transaction management endpoints
 */

/**
 * @swagger
 * /api/transactions/issue:
 *   post:
 *     summary: Issue goods to retailer
 *     tags: [Transactions]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - retailerId
 *               - amount
 *               - type
 *             properties:
 *               retailerId:
 *                 type: string
 *               amount:
 *                 type: number
 *               items:
 *                 type: string
 *               quantity:
 *                 type: number
 *               expectedRepaymentDate:
 *                 type: string
 *                 format: date
 *               notes:
 *                 type: string
 *     responses:
 *       201:
 *         description: Transaction created
 */
router.post('/issue', protect, issueGoods);

/**
 * @swagger
 * /api/transactions/repayment:
 *   post:
 *     summary: Record repayment
 *     tags: [Transactions]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - retailerId
 *               - amount
 *             properties:
 *               retailerId:
 *                 type: string
 *               amount:
 *                 type: number
 *               mode:
 *                 type: string
 *               transactionRef:
 *                 type: string
 *               notes:
 *                 type: string
 *     responses:
 *       201:
 *         description: Repayment recorded
 */
router.post('/repayment', protect, recordRepayment);

/**
 * @swagger
 * /api/transactions/retailer/{id}:
 *   get:
 *     summary: Get transactions for a retailer
 *     tags: [Transactions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: List of transactions
 */
router.get('/retailer/:id', protect, getRetailerTransactions);

module.exports = router;
