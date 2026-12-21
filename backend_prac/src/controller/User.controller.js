
import UserModel from "../models/User.model.js";
import bcrypt from "bcrypt"

export const registerUser = async(req, res)=>{
    try {
        const {fullName,email,passWord} = req.body;
        if(!fullName || !email || !passWord){
            return res.status(400).json({
                message:"All fields required"
            })
        }
        const existingUser = await UserModel.findOne({email})
        if(existingUser){
            return res.status(409).json({
                message:"User Email Already Exists"
            })
        }
        const hasedPassword = await bcrypt.hash(passWord,10)
        const newUser = await UserModel.create({fullName,email,passWord:hasedPassword})
        res.status(201).json({
            message:"user created successfully",
            newUser
        })
    } catch (error) {
         res.status(500).json({
            message:`Internal server error: ${error} `
         });
    }
}