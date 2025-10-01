import mongoose from "mongoose";
import { DB_URI,NODE_ENV    } from "../config/env.js";

if (!DB_URI) {
    throw new Error("DB_URI is not defined in environment variables");
}

const connectDB = async () => {
    try {
        await mongoose.connect(DB_URI); // Connect to the MongoDB database
        console.log(`Connected to the database successfully in ${NODE_ENV} mode.`);// Log success message
        
    }catch (error) {
        console.error("Error connecting to the database:", error);
        process.exit(1); // Exit the process with failure
    }
}

export default connectDB;