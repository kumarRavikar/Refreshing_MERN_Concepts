import express from  "express";
import "dotenv/config";
import connectDB from "./src/db/db.js";
import cookieParser from "cookie-parser";
import router from "./src/routes/user.router.js";
const app = express();
  app.use(express.json())
  app.use(cookieParser())
  app.use("/",router)

  const startServer = async()=>{
    try {
       connectDB()
       app.listen(8080,()=>{
  
       console.log("server is running on port 8080")
 })
    } catch (error) {
      console.log("Database connection failed:", error);
    }
  }
 startServer();