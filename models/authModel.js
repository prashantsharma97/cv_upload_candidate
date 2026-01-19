import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const authSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    }
}, { timestamps: true });

export const hashPassword = async (pass) =>{
    const salt = await bcrypt.genSalt(10);
    return await bcrypt.hash(pass, salt);
}

export const comparePassword = async (plainPass, hashedPass) =>{
    return await bcrypt.compare(plainPass, hashedPass);
}

export default mongoose.model('Auth', authSchema);
