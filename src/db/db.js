import mongoose from "mongoose";
import config from "../config/config.js";

import dns from "dns";

dns.setServers([
    '1.1.1.1',
    '8.8.8.8'
])

async function connectDB() {
    await mongoose.connect(config.mongoURI, );
    console.log("MongoDB connected ");
}

export default connectDB ;