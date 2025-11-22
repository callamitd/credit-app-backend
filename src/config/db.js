const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const connectDB = async () => {
    try {
        let mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/credit-guard';

        try {
            // Attempt to connect to the provided URI (e.g., local or cloud)
            const conn = await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 2000 });
            console.log(`MongoDB Connected: ${conn.connection.host}`);
        } catch (err) {
            console.log('Could not connect to provided MongoDB URI. Starting in-memory instance...');

            // Fallback to in-memory database
            const mongod = await MongoMemoryServer.create();
            const uri = mongod.getUri();

            const conn = await mongoose.connect(uri);
            console.log(`In-memory MongoDB Connected: ${conn.connection.host}`);
        }
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

module.exports = connectDB;
