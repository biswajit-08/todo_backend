import { Router } from "express";
import { createToDo,getAllToDos,getToDoById,updateToDo,deleteToDo } from "../controllers/to_do_controllers.js";

const toDoRouter = Router();

// Define to-do related routes here
toDoRouter.get('/', getAllToDos);
toDoRouter.get('/:id',getToDoById);
toDoRouter.post('/create', createToDo);
toDoRouter.put('/:id', updateToDo);
toDoRouter.delete('/:id', deleteToDo);

export default toDoRouter;