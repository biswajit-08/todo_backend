import  User from  '../models/user.model.js' ;

export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json({ success: true, data: users });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }   
};

export const getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select("-password");//findById is a mongoose method
        if (!user) {
            return res.status(404).json({ message: 'User not found' }); 

        res.status(200).json({ success: true, data: user });   } 
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};