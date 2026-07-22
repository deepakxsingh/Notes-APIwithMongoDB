import dotenv from "dotenv" ;
dotenv.config();

if (!process.env.PORT) {
    throw new Error("PORT is not setup in environment variable");
    
    
}
if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is not setup in environment variable");
    
    
}

const config = {
    port : process.env.PORT ,
    mongoURI :  process.env.MONGO_URI
}

export default config ;