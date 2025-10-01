import { Router } from "express";

const userRouter = Router();

// Define user-related routes here
userRouter.get('/', (req, res) => res.send('User Home Page for Users'));
userRouter.get('/:id', (req, res) => res.send(`User Profile for ID: ${req.params.id}`));    
userRouter.post('/', (req, res) => res.send('Create a new User'));
userRouter.put('/:id', (req, res) => res.send(`Update User with ID: ${req.params.id}`));
userRouter.delete('/:id', (req, res) => res.send(`Delete User with ID: ${req.params.id}`));

export default userRouter;