const request = require('supertest');
const app = require('../../src/app');
const { createTestUser } = require('../utils');
const mongoose = require('mongoose');

describe('Transaction Routes', () => {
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

    describe('POST /api/transactions/issue', () => {
        it('should create an issue transaction', async () => {
            const transactionData = {
                retailerId,
                type: 'issue',
                amount: 1000,
                items: 'Goods',
                quantity: 10,
                expectedRepaymentDate: new Date()
            };

            const res = await request(app)
                .post('/api/transactions/issue')
                .set('Authorization', `Bearer ${token}`)
                .send(transactionData);

            expect(res.statusCode).toBe(201);
            expect(res.body.amount).toBe(1000);
            expect(res.body.type).toBe('issue');
        });
    });

    describe('POST /api/transactions/repayment', () => {
        it('should create a repayment transaction', async () => {
            // Issue first to have balance
            await request(app)
                .post('/api/transactions/issue')
                .set('Authorization', `Bearer ${token}`)
                .send({
                    retailerId,
                    type: 'issue',
                    amount: 1000,
                    items: 'Goods',
                    quantity: 10
                });

            const transactionData = {
                retailerId,
                amount: 500,
                mode: 'Cash'
            };

            const res = await request(app)
                .post('/api/transactions/repayment')
                .set('Authorization', `Bearer ${token}`)
                .send(transactionData);

            expect(res.statusCode).toBe(201);
            expect(res.body.transaction.amount).toBe(500);
            expect(res.body.transaction.type).toBe('repayment');
        });
    });

    describe('GET /api/transactions/retailer/:retailerId', () => {
        it('should get transactions for a retailer', async () => {
            // Create a transaction first
            await request(app)
                .post('/api/transactions/issue')
                .set('Authorization', `Bearer ${token}`)
                .send({
                    retailerId,
                    type: 'issue',
                    amount: 1000,
                    items: 'Goods',
                    quantity: 10
                });

            const res = await request(app)
                .get(`/api/transactions/retailer/${retailerId}`)
                .set('Authorization', `Bearer ${token}`);

            expect(res.statusCode).toBe(200);
            expect(Array.isArray(res.body)).toBeTruthy();
            expect(res.body.length).toBeGreaterThan(0);
        });
    });
});
