import express from "express"
import { registerUser, userLogin } from "../controller/User.controller.js";

const router = express.Router();

router.post("/register",registerUser);
router.post("/login",userLogin)




export default router