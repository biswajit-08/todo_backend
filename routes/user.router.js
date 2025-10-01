import { Router } from "express";
import { getAllUsers,getUserById } from "../controllers/user.controller.js";
import authorize from "../middlewares/auth.middleware.js";


const userRouter = Router();

// Define user-related routes here
userRouter.get('/', getAllUsers);
userRouter.get('/:id',authorize, getUserById);
userRouter.post('/', (req, res) => res.send('Create a new User'));
userRouter.put('/:id', (req, res) => res.send(`Update User with ID: ${req.params.id}`));
userRouter.delete('/:id', (req, res) => res.send(`Delete User with ID: ${req.params.id}`));

export default userRouter;