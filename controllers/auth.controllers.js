import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import { JWT_EXPIRES_IN, JWT_SECRET } from "../config/env.js"; // Fixed typo

export const signUp = async (req, res, next) => {
    const session = await mongoose.startSession();
    session.startTransaction();
    try {
        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email }).session(session);
        if (existingUser) {
            const error = new Error('User already exists with this email');
            error.status = 400;
            throw error;
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Save user
        const newUsers = await User.create({ name, email, password: hashedPassword }, { session });

        // Generate token
        const token = jwt.sign({ id: newUsers._id, email: newUsers.email }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
        newUsers.token = token;

        await session.commitTransaction();
        session.endSession();

        res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: { token, user: newUsers } // Fixed from newUsers[0]
        });

    } catch (error) {
        await session.abortTransaction();
        session.endSession();
        return next(error);
    }
};

export const signIn = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const existingUser = await User.findOne({ email });
        if (!existingUser) {
            const error = new Error('Invalid email or password');
            error.status = 401;
            throw error;
        }

        if (!existingUser.password) {
            return res.status(500).json({ success: false, message: "Password not stored correctly" });
        }

        const isPasswordValid = await bcrypt.compare(password, existingUser.password);

        if (!isPasswordValid) {
            const error = new Error('Invalid email or password');
            error.status = 401;
            throw error;
        }

        const token = jwt.sign({ id: existingUser._id, email: existingUser.email }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

        res.status(200).json({
            success: true,
            message: "User signed in successfully",
            data: { token, user: existingUser }
        });

    } catch (error) {
        next(error);
    }
};

export const signOut = async (req, res) => {
    // For JWT, the client usually deletes the token. Here, just send a message
    res.status(200).json({ success: true, message: "Sign out successful. Please delete the token on client side." });
};

// Additional functions like password reset, email verification can be added similarly
