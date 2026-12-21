import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
     fullName:{type:String, required:true, },
     email:{type:String, required:true, unique:true},
     passWord:{type:String, required:true},
     role:{type:String, enum:["user","admin"], default:"user"},
     isActive:{type:Boolean, default:false}
},{timestamps:true})

const UserModel = mongoose.model("User",UserSchema);

export default UserModel;