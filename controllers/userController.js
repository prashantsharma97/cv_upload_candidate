import Users from '../models/userModel.js';
import fs from "fs";

const createUser = async (req, res) => {
    try {
        const { name, email, phone_number, job_title, city } = req.body;
        const pdf = req.file ? req.file.path.replace(/\\/g, "/") : null;

        if (!name || !email || !phone_number || !job_title || !city || !pdf) {
            if (pdf) fs.unlinkSync(pdf);
            return res.status(400).json({ message: "All fields are required" });
        }

        const existingUser = await Users.findOne({ email });

        if (existingUser) {
            if (pdf) fs.unlinkSync(pdf);
            return res.status(409).json({
                message: "User already exists"
            });
        }

        const newUser = new Users({ name, email, phone_number, job_title, city, pdf });
        await newUser.save();
        res.status(201).json(newUser);
    } catch (error) {
        if (req.file) fs.unlinkSync(req.file.path);
        res.status(500).json({ message: "Error creating user", error });
    }
};

const getAllUsers = async (req, res) => {
    try {
        const users = await Users.find();
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: "Error fetching users", error });
    }

}

const editUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, phone_number, job_title, city } = req.body;
        const pdf = req.file ? req.file.path.replace(/\\/g, "/") : null;
        const user = await Users.findByIdAndUpdate(
            id, { name, email, phone_number, job_title, city, pdf }, { new: true }
        );

        if (!user) return res.status(404).json({ message: "User not found" });
        res.status(200).json({ message: "User updated successfully", user });

    } catch (error) {
        res.status(500).json({ message: "Error updating user", error });
    }
};

const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await Users.findByIdAndDelete(id);
        if (!user) return res.status(404).json({ message: "User not found" });
        res.status(200).json({ message: "User deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting user", error });
    }
};

export { getAllUsers, createUser, editUser, deleteUser };