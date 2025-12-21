const mongoose = require('mongoose');
const User = require('../../src/models/User');

describe('User Model Test', () => {
    it('should create & save user successfully', async () => {
        const userData = {
            name: 'Test User',
            mobile: '9876543210',
            role: 'admin'
        };
        const validUser = new User(userData);
        const savedUser = await validUser.save();

        expect(savedUser._id).toBeDefined();
        expect(savedUser.name).toBe(userData.name);
        expect(savedUser.role).toBe(userData.role);
    });

    it('should fail to save user without required fields', async () => {
        const userWithoutRequiredField = new User({ name: 'Test User' });
        let err;
        try {
            await userWithoutRequiredField.save();
        } catch (error) {
            err = error;
        }
        expect(err).toBeInstanceOf(mongoose.Error.ValidationError);
        expect(err.errors.mobile).toBeDefined();
    });

    it('should fail to save user with duplicate mobile', async () => {
        const userData = {
            name: 'Test User',
            mobile: '9876543210',
            role: 'admin'
        };
        await new User(userData).save();

        let err;
        try {
            await new User(userData).save();
        } catch (error) {
            err = error;
        }
        expect(err).toBeDefined();
        expect(err.code).toBe(11000);
    });
});
