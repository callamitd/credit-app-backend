const mongoose = require('mongoose');
const Retailer = require('../../src/models/Retailer');

describe('Retailer Model Test', () => {
  it('should create & save retailer successfully', async () => {
    const retailerData = {
      name: 'Test Retailer',
      shopName: 'Test Shop',
      aadhaar: 'XXXXXXXX1234',
      mobile: '9876543210',
      address: '123 Test St',
      photoUrl: 'http://example.com/photo.jpg',
      location: {
        latitude: 12.34,
        longitude: 56.78
      },
      consentObtained: true,
      consentDate: new Date(),
      dataRetentionDate: new Date()
    };
    const validRetailer = new Retailer(retailerData);
    const savedRetailer = await validRetailer.save();

    expect(savedRetailer._id).toBeDefined();
    expect(savedRetailer.name).toBe(retailerData.name);
    expect(savedRetailer.aadhaar).toBe(retailerData.aadhaar);
    expect(savedRetailer.mobile).toBe(retailerData.mobile);
  });

  it('should fail to save retailer without required fields', async () => {
    const retailerWithoutRequiredField = new Retailer({ name: 'Test Retailer' });
    let err;
    try {
      await retailerWithoutRequiredField.save();
    } catch (error) {
      err = error;
    }
    expect(err).toBeInstanceOf(mongoose.Error.ValidationError);
    expect(err.errors.mobile).toBeDefined();
    expect(err.errors.shopName).toBeDefined();
    expect(err.errors.consentObtained).toBeDefined();
  });

  it('should fail to save retailer with invalid aadhaar format', async () => {
    const retailerData = {
      name: 'Test Retailer',
      shopName: 'Test Shop',
      aadhaar: '123456789012', // Invalid format, should be masked
      mobile: '9876543210',
      address: '123 Test St',
      consentObtained: true
    };
    let err;
    try {
      await new Retailer(retailerData).save();
    } catch (error) {
      err = error;
    }
    expect(err).toBeInstanceOf(mongoose.Error.ValidationError);
    expect(err.errors.aadhaar).toBeDefined();
  });
});
