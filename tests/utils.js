const jwt = require('jsonwebtoken');
const User = require('../src/models/User');

const createTestUser = async () => {
    const user = await User.create({
        name: 'Test User',
        mobile: '9999999999',
        role: 'admin'
    });
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'secret', {
        expiresIn: '1d',
    });
    return { user, token };
};

module.exports = { createTestUser };
