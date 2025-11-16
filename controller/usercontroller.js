const user = require('../model/user');

const registeruser = async (req, res) => {
    try {
        const { name } = req.body;

        const newUser = new user({
            name
        });
        res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: await newUser.save()
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to register user",
            error: error.message
        });
    }
};

module.exports = { registeruser };