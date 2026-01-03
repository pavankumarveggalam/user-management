const User = require("../models/User");

//New User
exports.createUser = async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.json(user);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

//Get All Users
exports.getUsers = async (req, res) => {
    const users = await User.find();
    res.json(users);
};

//Get a SingleUser
exports.getUser = async (req, res) => {
    const user = await User.findById(req.params.id);
    res.json(user);
};

//Update a User
exports.updateUser = async (req, res) => {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
    });
    res.json(user);
};

//Delete a User
exports.deleteUser = async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    res.json({message: "User deleted"});
};