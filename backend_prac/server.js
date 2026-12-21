import express from  "express";
import "dotenv/config";
import connectDB from "./src/db/db.js";
import router from "./src/routes/user.router.js";
const app = express();
  app.use(express.json())
  app.use("/",router)
 app.listen(8080,()=>{
   connectDB()
 console.log("server is running on port 8080")
 })