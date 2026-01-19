import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    phone_number: {
        type: String,
        required: true,
        unique: true
    },
    job_title: {
        type: String,
        required: true
    },
    city: {
        type: String,
        required: true
    },
    pdf: {
        type: String,
        required: false
    }
}, { timestamps: true });

export default mongoose.model('User', userSchema);