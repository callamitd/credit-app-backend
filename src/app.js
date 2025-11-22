const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static folder for uploads
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

app.get('/', (req, res) => {
    res.send('Credit Guard API is running...');
});

// Swagger UI
const swaggerUi = require('swagger-ui-express');
const swaggerSpecs = require('./config/swagger');
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs));

// API Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/retailers', require('./routes/retailerRoutes'));
app.use('/api/transactions', require('./routes/transactionRoutes'));
app.use('/api/flags', require('./routes/flagRoutes'));

module.exports = app;
