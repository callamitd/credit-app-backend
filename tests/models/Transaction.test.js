const mongoose = require('mongoose');
const Transaction = require('../../src/models/Transaction');

describe('Transaction Model Test', () => {
    it('should create & save transaction successfully', async () => {
        const transactionData = {
            retailer: new mongoose.Types.ObjectId(),
            type: 'issue',
            amount: 1000,
            items: 'Goods',
            quantity: 10,
            expectedRepaymentDate: new Date(),
            createdBy: new mongoose.Types.ObjectId()
        };
        const validTransaction = new Transaction(transactionData);
        const savedTransaction = await validTransaction.save();

        expect(savedTransaction._id).toBeDefined();
        expect(savedTransaction.amount).toBe(transactionData.amount);
        expect(savedTransaction.type).toBe(transactionData.type);
    });

    it('should fail to save transaction without required fields', async () => {
        const transactionWithoutRequiredField = new Transaction({ amount: 1000 });
        let err;
        try {
            await transactionWithoutRequiredField.save();
        } catch (error) {
            err = error;
        }
        expect(err).toBeInstanceOf(mongoose.Error.ValidationError);
        expect(err.errors.retailer).toBeDefined();
        expect(err.errors.type).toBeDefined();
    });

    it('should fail to save transaction with invalid type', async () => {
        const transactionData = {
            retailer: new mongoose.Types.ObjectId(),
            type: 'invalid_type',
            amount: 1000
        };
        let err;
        try {
            await new Transaction(transactionData).save();
        } catch (error) {
            err = error;
        }
        expect(err).toBeInstanceOf(mongoose.Error.ValidationError);
        expect(err.errors.type).toBeDefined();
    });
});
