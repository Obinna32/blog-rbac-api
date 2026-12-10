require("dotenv").config();
const mongoose = require("mongoose");

const connectDB = async () => {
    try{
        await mongoose.connect(process.env.MONGODB_URI);
        console.log(`MongoDB connected: ${conn.connection.host}`);
        console.log(`MongoDB connected on port ${process.env.PORT}`);
    } catch(error){
        console.error("Error connecting to Database:", error.message);
        process.exit(1);
    }
}

module.exports = connectDB;