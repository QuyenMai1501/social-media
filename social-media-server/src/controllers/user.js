const UserModel = require('../models/user');

const createUser = async (req, res) => {
    try {
        const { userEmail, userFullName } = req.body;

        const isExists = await UserModel.findOne({
            userEmail: userEmail,
        });

        if (isExists) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const newUser = new UserModel({
            userEmail,
            userFullName,
        });

        const savedUser = await newUser.save();
        res.status(201).json({ message: 'User created successfully', user: savedUser });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
}

module.exports = {
    createUser,
};