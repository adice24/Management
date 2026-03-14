const mongoose = require('mongoose');

let mongoServer;

const connectDB = async () => {
    try {
        let uri = process.env.MONGO_URI;

        // Use in-memory MongoDB if configured (no external MongoDB needed)
        if (process.env.USE_MEMORY_DB === 'true') {
            const { MongoMemoryServer } = require('mongodb-memory-server');
            mongoServer = await MongoMemoryServer.create();
            uri = mongoServer.getUri();
            console.log('🧠 Using in-memory MongoDB');
        }

        const conn = await mongoose.connect(uri);
        console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
        return conn;
    } catch (error) {
        console.error(`❌ Error: ${error.message}`);
        process.exit(1);
    }
};

const getMongoServer = () => mongoServer;

module.exports = connectDB;
module.exports.getMongoServer = getMongoServer;
