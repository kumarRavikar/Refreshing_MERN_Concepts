
import UserModel from "../models/User.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
export const registerUser = async(req, res)=>{
    try {
        const {fullName,email,passWord} = req.body;
        if(!fullName || !email || !passWord){
            return res.status(400).json({
                success:false,
                message:"All fields required"
            })
        }
        const existingUser = await UserModel.findOne({email})
        if(existingUser){
            return res.status(409).json({
                success:false,
                message:"User Email Already Exists"
            })
        }
        const hasedPassword = await bcrypt.hash(passWord,10)
        const newUser = await UserModel.create({fullName,email,passWord:hasedPassword})
        res.status(201).json({
            success:true,
            message:"user created successfully",
            newUser
        })
    } catch (error) {
         res.status(500).json({
            success:false,
            message:`Internal server error: ${error} `
         });
    }
}

export const userLogin = async(req, res)=>{
    try {
        const {email, passWord} = req.body;
         console.log("email and password send by user =>",email , "password =>",passWord )
        if(!email || !passWord){
            return res.status(400).json({
                success:false,
                message:"email and password will be required"
            })
        }
        const existingUser = await UserModel.findOne({email});
        if(!existingUser){
            return res.status(404).json({
                success:false,
                message:"User not found please Register first!!"
            })
        }
        const isPasswordCorrect = await bcrypt.compare(passWord,existingUser.passWord);
        if(!isPasswordCorrect){
            return res.status(401).json({
                success:false,
                message:"password is incorrect !! try another password"
            })
        }
        const token =  await jwt.sign({
            user_Id:existingUser._id
          },process.env.JWT_SECRET,{expiresIn:"1d"});

          return res.cookie("accessToken",token).status(200).json({
            success:true,  
            message:"User login successfully",
              token,
              user:{
                name:existingUser.fullName,
                email:existingUser.email
              }
          })
    } catch (error) {
       return res.status(500).json({
        success:false,
        message:`Internal server Error from login :- ${error}`
       })   
    }

}

export const userLogout = async(req, res)=>{
    try {
        return res.clearCookie("accessToken").status(200).json({
            success:true,
            message:"user logOut Successfully"
        })

    } catch (error) {
        return res.status(500).json({
            success:false,
            message:`Internal Server Error From Logout => ${error}`
        })
    }
}