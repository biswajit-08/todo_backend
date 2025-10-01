import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import { JWT_EXPIERES_IN, JWT_SECRET } from "../config/env.js";

export const signUp = async (req, res,next) => {
    const session = await mongoose.startSession();
    session.startTransaction();
    try {
        // Simulate user registration logic here
        // e.g., validate input, hash password, save user to database, etc.
        const {name,email,password}=req.body;// Destructure user details from request body

        const existingUser=await User.findOne({email}).session(session);
        if(existingUser){
            const error=new Error('User already exists with this email');
            error.status=400;
            throw error;
        }
        //HASH PASSWORD
        const salt = await bcrypt.genSalt(10);//
        const hashedPassword = await bcrypt.hash(password, salt);
        // Save user to database

        const newUsers = await User.create({name,email,password :hashedPassword },{session});// Create a new user instance
        
        const token = jwt.sign({ id: newUsers._id, email: newUsers.email }, JWT_SECRET, { expiresIn: JWT_EXPIERES_IN });//
        newUsers.token = token;
        
        
        await session.commitTransaction();  
        session.endSession();
        // Send a success response
        res.status(201).json({ sucess:true, message: "User registered successfully", data: { token, user: newUsers[0] } });

    }
    catch (error) {
        await session.abortTransaction();
        session.endSession();
        return next(error);
    }
}

// You can add more authentication-related controller functions here
export const signIn = async (req, res,next) => {
    try {
        const { email, password } = req.body;// Destructure email and password from request body    
        
        const existingUser = await User.findOne({ email });// Find user by email
        if (!existingUser) {
            const error = new Error('Invalid email or password');
            error.status = 401;// Unauthorized
            throw error;
        }
        if (!existingUser.password) {
      return res.status(500).json({ success: false, message: "Password not stored correctly" });
    }


        const isPasswordValid = await bcrypt.compare(password, existingUser.password);// Compare provided password with hashed password
        
        if (!isPasswordValid) {
            const error = new Error('Invalid email or password');
            error.status = 401;
            throw error;
        }
        const token = jwt.sign({ id: existingUser._id, email: existingUser.email }, JWT_SECRET, { expiresIn: JWT_EXPIERES_IN });// Generate JWT token
    
        res.status(200).json({ success:true, message: "User signed in successfully", data: { token, user: existingUser } });// Send success response with token and user data
    } catch (error) {
         next(error);
    }


}



export const signOut = async (req, res) => {
    res.send('Sign Out  For access');//
}