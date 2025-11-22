const express = require('express');
const router = express.Router();
const { createFlag, getFlags, updateFlagStatus } = require('../controllers/flagController');
const { protect } = require('../middleware/authMiddleware');

/**
 * @swagger
 * tags:
 *   name: Flags
 *   description: Retailer flagging endpoints
 */

/**
 * @swagger
 * /api/flags:
 *   post:
 *     summary: Create a flag
 *     tags: [Flags]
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
 *               - reason
 *             properties:
 *               retailerId:
 *                 type: string
 *               reason:
 *                 type: string
 *                 enum: [Non-payment, Fraud, Abusive Behavior, Other]
 *               notes:
 *                 type: string
 *               evidenceUrl:
 *                 type: string
 *               publishToNetwork:
 *                 type: boolean
 *     responses:
 *       201:
 *         description: Flag created
 *   get:
 *     summary: Get all flags (Admin)
 *     tags: [Flags]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of flags
 */
router.route('/').post(protect, createFlag).get(protect, getFlags);

/**
 * @swagger
 * /api/flags/{id}:
 *   patch:
 *     summary: Update flag status
 *     tags: [Flags]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - status
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [published, unpublished, rejected]
 *     responses:
 *       200:
 *         description: Flag status updated
 */
router.route('/:id').patch(protect, updateFlagStatus);

module.exports = router;
