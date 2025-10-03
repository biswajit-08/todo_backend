import mongoose from "mongoose";

const toDoSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    status: {
        type:  Boolean  ,
        default: false,
        
    },
    dueDate: {  
        type: Date,
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
}, { timestamps: true });

const ToDo = mongoose.model('ToDo', toDoSchema);

export default ToDo;