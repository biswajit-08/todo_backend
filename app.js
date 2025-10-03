import express from 'express';
import {PORT} from './config/env.js';
import userRouter from './routes/user.router.js';
import authRouter from './routes/auth.router.js';
import subscriptionRouter from './routes/subscription.router.js';
import connectDB from './database/db.js';
import cookieParser from 'cookie-parser';
import errormiddleware from './middlewares/error.middleware.js';
import bcrypt from 'bcryptjs';
import toDoRouter from './routes/to_do_routes.js';


const app = express(); // Create an Express application

app.use(express.json()); // Middleware to parse JSON request bodies
app.use(express.urlencoded({ extended: true })); // Middleware to parse URL-encoded request bodies
app.use(cookieParser()); // Middleware to parse cookies

app.use('/api/v1/auth', authRouter); // Use the auth router for /auth routes
app.use('/api/v1/users', userRouter); // Use the user router for /users routes
app.use('/api/v1/subscriptions', subscriptionRouter); // Use the subscription router for /subscriptions routes 
app.use('/api/v1/to-dos', toDoRouter); // Use the to-do router for /to-dos routes

app.use(errormiddleware); // Use the error handling middleware


app.get('/', (req, res) => {
    res.send('WEL-COME to TASK-BUKKET'); // Send a response for the root route
});

app.listen(PORT, async () => {
    console.log(`Server is running on http://localhost:${PORT}`);// Log the server start message
    
    connectDB();// Connect to the database when the server starts
});



export default app; // Export the app for testing or further use