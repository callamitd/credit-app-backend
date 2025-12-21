const request = require('supertest');
const app = require('../../src/app');
const { createTestUser } = require('../utils');

describe('Flag Routes', () => {
    let token;
    let retailerId;

    beforeEach(async () => {
        const { token: t } = await createTestUser();
        token = t;

        // Create a retailer
        const retailerRes = await request(app)
            .post('/api/retailers')
            .set('Authorization', `Bearer ${token}`)
            .send({
                name: 'Test Retailer',
                shopName: 'Test Shop',
                mobile: '9876543210',
                address: '123 Test St',
                consentObtained: true
            });
        retailerId = retailerRes.body._id;
    });

    describe('POST /api/flags', () => {
        it('should create a flag', async () => {
            const flagData = {
                retailerId,
                reason: 'Non-payment',
                notes: 'Late payment',
                publishToNetwork: true
            };

            const res = await request(app)
                .post('/api/flags')
                .set('Authorization', `Bearer ${token}`)
                .send(flagData);

            expect(res.statusCode).toBe(201);
            expect(res.body.reason).toBe('Non-payment');
            expect(res.body.status).toBe('pending_review');
        });
    });

    describe('GET /api/flags', () => {
        it('should get all flags', async () => {
            // Create a flag first
            await request(app)
                .post('/api/flags')
                .set('Authorization', `Bearer ${token}`)
                .send({
                    retailerId,
                    reason: 'Non-payment',
                    notes: 'Late payment',
                    publishToNetwork: true
                });

            const res = await request(app)
                .get('/api/flags')
                .set('Authorization', `Bearer ${token}`);

            expect(res.statusCode).toBe(200);
            expect(Array.isArray(res.body)).toBeTruthy();
            expect(res.body.length).toBeGreaterThan(0);
        });
    });
});
