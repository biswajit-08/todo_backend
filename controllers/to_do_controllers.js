import ToDo from '../models/to_do_model.js';

// Create a new to-do item
export const createToDo = async (req, res) => {
    try {
        const { title, description, dueDate } = req.body;
        const userId = req.user.id; // Assuming user ID is available in req.user
        const newToDo = new ToDo({ title, description, dueDate, userId });
        await newToDo.save();
        res.status(201).json({ success: true, data: newToDo });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }   
};

// Get all to-do items for the logged-in user
export const getAllToDos = async (req, res) => {
    try {
        const userId = req.user.id; // Assuming user ID is available in req.user
        const toDos = await ToDo.find({ userId });
        res.status(200).json({ success: true, data: toDos });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }   
};  
// Get a single to-do item by ID
export const getToDoById = async (req, res) => {
    try { 
        const toDo = await ToDo.findById(req.params.id);
        if (!toDo) {
            return res.status(404).json({ message: 'To-Do not found' });
        }   
        res.status(200).json({ success: true, data: toDo });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }   
};

// Update a to-do item by ID
export const updateToDo = async (req, res) => {
    try {
        const toDo = await ToDo.findByIdAndUpdate(req.params.id, req.body
, { new: true });


        if (!toDo) {
            return res.status(404).json({ message: 'To-Do not found' });
        }

        res.status(200).json({ success: true, data: toDo });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete a to-do item by ID        
export const deleteToDo = async (req, res) => {
    try {
        const toDo = await ToDo.findByIdAndDelete(req.params.id);
        if (!toDo) {
            return res.status(404).json({ message: 'To-Do not found' });
        }   

        res.status(200).json({ success: true, message: 'To-Do deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

