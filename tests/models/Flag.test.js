const mongoose = require('mongoose');
const Flag = require('../../src/models/Flag');

describe('Flag Model Test', () => {
    it('should create & save flag successfully', async () => {
        const flagData = {
            retailer: new mongoose.Types.ObjectId(),
            reason: 'Non-payment',
            notes: 'Retailer did not pay on time',
            status: 'pending_review',
            reportedBy: new mongoose.Types.ObjectId()
        };
        const validFlag = new Flag(flagData);
        const savedFlag = await validFlag.save();

        expect(savedFlag._id).toBeDefined();
        expect(savedFlag.reason).toBe(flagData.reason);
        expect(savedFlag.status).toBe(flagData.status);
    });

    it('should fail to save flag without required fields', async () => {
        const flagWithoutRequiredField = new Flag({ notes: 'Some notes' });
        let err;
        try {
            await flagWithoutRequiredField.save();
        } catch (error) {
            err = error;
        }
        expect(err).toBeInstanceOf(mongoose.Error.ValidationError);
        expect(err.errors.retailer).toBeDefined();
        expect(err.errors.reason).toBeDefined();
    });

    it('should fail to save flag with invalid reason', async () => {
        const flagData = {
            retailer: new mongoose.Types.ObjectId(),
            reason: 'Invalid Reason',
            notes: 'Some notes'
        };
        let err;
        try {
            await new Flag(flagData).save();
        } catch (error) {
            err = error;
        }
        expect(err).toBeInstanceOf(mongoose.Error.ValidationError);
        expect(err.errors.reason).toBeDefined();
    });
});
