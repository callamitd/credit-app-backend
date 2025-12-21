const request = require('supertest');
const app = require('../../src/app');
const User = require('../../src/models/User');

describe('Auth Routes', () => {
    describe('POST /api/auth/send-otp', () => {
        it('should send OTP successfully', async () => {
            const res = await request(app)
                .post('/api/auth/send-otp')
                .send({ mobile: '9876543210' });

            expect(res.statusCode).toBe(200);
            expect(res.body.message).toBe('OTP sent successfully');
            expect(res.body.dev_otp).toBeDefined();
        });

        it('should fail without mobile number', async () => {
            const res = await request(app)
                .post('/api/auth/send-otp')
                .send({});

            expect(res.statusCode).toBe(400);
            expect(res.body.message).toBe('Mobile number is required');
        });
    });

    describe('POST /api/auth/verify-otp', () => {
        it('should verify OTP and login successfully', async () => {
            // First send OTP
            const sendOtpRes = await request(app)
                .post('/api/auth/send-otp')
                .send({ mobile: '9876543210' });

            const otp = sendOtpRes.body.dev_otp;

            // Then verify OTP
            const res = await request(app)
                .post('/api/auth/verify-otp')
                .send({ mobile: '9876543210', otp });

            expect(res.statusCode).toBe(200);
            expect(res.body.token).toBeDefined();
            expect(res.body.user).toBeDefined();
            expect(res.body.user.mobile).toBe('9876543210');
        });

        it('should fail with invalid OTP', async () => {
            // First send OTP
            await request(app)
                .post('/api/auth/send-otp')
                .send({ mobile: '9876543210' });

            // Then verify with wrong OTP
            const res = await request(app)
                .post('/api/auth/verify-otp')
                .send({ mobile: '9876543210', otp: '0000' });

            expect(res.statusCode).toBe(400);
            expect(res.body.message).toBe('Invalid or expired OTP');
        });
    });
});
