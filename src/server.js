require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');

const PORT = process.env.PORT || 3000;

async function start() {
    if (!process.env.JWT_SECRET) {
        console.error('JWT_SECRET is missing in .env');
        process.exit(1);
    
    if (!process.env.MONGODB_URI){
        console.error('MONGODB_URI is missing in .env');
        process.exit(1);
    }
    }
    try {
        await connectDB();
        app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
    } catch (err) {
        console.error('Failed to start server:', err.message);
        process.exit(1);
    }
}

start();