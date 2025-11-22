const express = require('express');
const router = express.Router();
const { registerRetailer, getRetailers, getRetailerById } = require('../controllers/retailerController');
const { protect } = require('../middleware/authMiddleware');
const { validateAadhaarPrivacy } = require('../middleware/validationMiddleware');

/**
 * @swagger
 * tags:
 *   name: Retailers
 *   description: Retailer management endpoints
 */

/**
 * @swagger
 * /api/retailers:
 *   post:
 *     summary: Register a new retailer
 *     tags: [Retailers]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - shopName
 *               - mobile
 *               - address
 *               - consentObtained
 *             properties:
 *               name:
 *                 type: string
 *               shopName:
 *                 type: string
 *               mobile:
 *                 type: string
 *               address:
 *                 type: string
 *               gstin:
 *                 type: string
 *               aadhaar:
 *                 type: string
 *                 description: Masked Aadhaar number (XXXXXXXX1234)
 *               consentObtained:
 *                 type: boolean
 *                 description: Explicit consent obtained from retailer
 *                 example: true
 *     responses:
 *       201:
 *         description: Retailer registered
 *       400:
 *         description: Retailer already exists
 *   get:
 *     summary: Search retailers
 *     tags: [Retailers]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         description: Search by name, shop name, or mobile
 *     responses:
 *       200:
 *         description: List of retailers
 */
/**
 * @swagger
 * /api/retailers/search/face:
 *   post:
 *     summary: Search retailer by face (Mock)
 *     tags: [Retailers]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               image:
 *                 type: string
 *                 description: Base64 image or URL
 *     responses:
 *       200:
 *         description: Match result
 */
router.post('/search/face', protect, registerRetailer.searchFace || require('../controllers/retailerController').searchFace);

router.route('/').post(protect, validateAadhaarPrivacy, registerRetailer).get(protect, getRetailers);

/**
 * @swagger
 * /api/retailers/{id}:
 *   get:
 *     summary: Get retailer by ID
 *     tags: [Retailers]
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
 *         description: Retailer details
 *       404:
 *         description: Retailer not found
 */
router.route('/:id').get(protect, getRetailerById);

module.exports = router;
