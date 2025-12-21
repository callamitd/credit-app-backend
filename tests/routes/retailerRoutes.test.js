const request = require('supertest');
const app = require('../../src/app');
const { createTestUser } = require('../utils');
const mongoose = require('mongoose');

describe('Retailer Routes', () => {
    let token;
    let userId;

    beforeEach(async () => {
        const { user, token: t } = await createTestUser();
        token = t;
        userId = user._id;
    });

    describe('POST /api/retailers', () => {
        it('should register a new retailer', async () => {
            const retailerData = {
                name: 'Test Retailer',
                shopName: 'Test Shop',
                mobile: '9876543210',
                address: '123 Test St',
                aadhaar: 'XXXXXXXX1234',
                consentObtained: true
            };

            const res = await request(app)
                .post('/api/retailers')
                .set('Authorization', `Bearer ${token}`)
                .send(retailerData);

            expect(res.statusCode).toBe(201);
            expect(res.body.name).toBe(retailerData.name);
            expect(res.body.registeredBy).toBe(userId.toString());
        });

        it('should fail without consent', async () => {
            const retailerData = {
                name: 'Test Retailer',
                shopName: 'Test Shop',
                mobile: '9876543210',
                address: '123 Test St',
                aadhaar: 'XXXXXXXX1234',
                consentObtained: false
            };

            const res = await request(app)
                .post('/api/retailers')
                .set('Authorization', `Bearer ${token}`)
                .send(retailerData);

            expect(res.statusCode).toBe(400);
            expect(res.body.message).toBe('Explicit consent is required to register a retailer.');
        });
    });

    describe('GET /api/retailers', () => {
        it('should get all retailers', async () => {
            // Create a retailer first
            await request(app)
                .post('/api/retailers')
                .set('Authorization', `Bearer ${token}`)
                .send({
                    name: 'Test Retailer',
                    shopName: 'Test Shop',
                    mobile: '9876543210',
                    address: '123 Test St',
                    consentObtained: true
                });

            const res = await request(app)
                .get('/api/retailers')
                .set('Authorization', `Bearer ${token}`);

            expect(res.statusCode).toBe(200);
            expect(Array.isArray(res.body)).toBeTruthy();
            expect(res.body.length).toBeGreaterThan(0);
        });

        it('should search retailers', async () => {
            await request(app)
                .post('/api/retailers')
                .set('Authorization', `Bearer ${token}`)
                .send({
                    name: 'Search Me',
                    shopName: 'Search Shop',
                    mobile: '1111111111',
                    address: '123 Test St',
                    consentObtained: true
                });

            const res = await request(app)
                .get('/api/retailers?query=Search')
                .set('Authorization', `Bearer ${token}`);

            expect(res.statusCode).toBe(200);
            expect(res.body.length).toBeGreaterThan(0);
            expect(res.body[0].name).toContain('Search');
        });
    });

    describe('GET /api/retailers/:id', () => {
        it('should get retailer by id', async () => {
            const createRes = await request(app)
                .post('/api/retailers')
                .set('Authorization', `Bearer ${token}`)
                .send({
                    name: 'Test Retailer',
                    shopName: 'Test Shop',
                    mobile: '9876543210',
                    address: '123 Test St',
                    consentObtained: true
                });

            const retailerId = createRes.body._id;

            const res = await request(app)
                .get(`/api/retailers/${retailerId}`)
                .set('Authorization', `Bearer ${token}`);

            expect(res.statusCode).toBe(200);
            expect(res.body._id).toBe(retailerId);
        });

        it('should return 404 for non-existent retailer', async () => {
            const fakeId = new mongoose.Types.ObjectId();
            const res = await request(app)
                .get(`/api/retailers/${fakeId}`)
                .set('Authorization', `Bearer ${token}`);

            expect(res.statusCode).toBe(404);
        });
    });
});
