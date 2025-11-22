const validateAadhaarPrivacy = (req, res, next) => {
    const { aadhaar } = req.body;

    if (aadhaar) {
        // Check if it looks like a raw 12-digit number
        if (/^\d{12}$/.test(aadhaar)) {
            return res.status(400).json({
                message: 'Privacy Violation: Raw Aadhaar number detected. Please mask the first 8 digits before sending.'
            });
        }

        // Enforce masked format (XXXXXXXX1234)
        if (!/^X{8}\d{4}$/.test(aadhaar)) {
            return res.status(400).json({
                message: 'Invalid Aadhaar format. Expected masked format: XXXXXXXX1234'
            });
        }
    }
    next();
};

module.exports = { validateAadhaarPrivacy };
