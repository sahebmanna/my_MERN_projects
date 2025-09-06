import mongoose, { Error } from "mongoose";
import { DB_URI, NODE_ENV } from "../config/env.js";

if (!DB_URI) {
    throw Error('please define MONGODB_URI environment variable inside .env.<development/production>.local');

}
const connectToDatabase = async() => {
    try {
        await mongoose.connect(DB_URI);
        console.log(`connected to database ${NODE_ENV} mode`);

    } catch (error) {
        console.error('error connecting to database :', error);
        process.exit(1);
    }
}
export default connectToDatabase;