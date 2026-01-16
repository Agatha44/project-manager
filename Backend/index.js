import cors from "cors"
import dotenv from "dotenv"
import express from "express"
import mongoose from "mongoose"
import morgan from "morgan"
import routes from "./routes/index.js"

dotenv.config()

const app = express();

app.use(cors({
    origin:process.env.FRONTEND_URL,
    methods:["GET","POST","DELETE","PUT"],
    allowedHeaders:["Content-Type","Authorization"],
}));
app.use(morgan("dev"));
app.use(express.json());

//db connection
if (!process.env.MONGODB_URI) {
    console.error("❌ MONGODB_URI is not defined in .env file");
    process.exit(1);
}

mongoose.connect(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 10000,
    socketTimeoutMS: 45000,
})
.then(() => {
    console.log("✅ DB Connected successfully");
    
    // Start server only after DB connection is established
    const PORT = process.env.PORT || 5000;
    
    app.get("/",async(req,res) =>{
        res.status(200).json({
            message:"welcome to TaskHub API",
        });
    });
    //http:localhost:5000/api-v1/
    app.use("/api-v1",routes);

    //error middleware
    app.use((err,req,res,next) => {
        console.log(err.stack);
        res.status(404).json({message:"Internal Server Error"});
    });
    // not found middleware
    app.use((req,res) => {
        res.status(404).json({
            message:"Not Found"
        })
    })
    
    app.listen(PORT, ()=>{ 
        console.log(`🚀 Server is running on port ${PORT}`)
    });
})
.catch((err) => {
    console.error("❌ Failed to connect to DB:", err.message);
    if (err.name === 'MongooseServerSelectionError') {
        console.error("\n💡 IP Whitelist Issue Detected!");
        console.error("📋 To fix this:");
        console.error("   1. Go to MongoDB Atlas Dashboard");
        console.error("   2. Navigate to: Network Access → IP Access List");
        console.error("   3. Click 'Add IP Address'");
        console.error("   4. Click 'Allow Access from Anywhere' (0.0.0.0/0) for development");
        console.error("   5. Or add your current IP address");
        console.error("\n🔗 Link: https://cloud.mongodb.com/v2#/security/network/whitelist");
    }
    process.exit(1);
});