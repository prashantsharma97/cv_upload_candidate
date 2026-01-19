import express from 'express';
import { getAllUsers, createUser, editUser, deleteUser, registerUser, loginUser } from '../controllers/userController.js';
import uploadFile from 'multer-upload-helper';

const router = express.Router();

const upload = uploadFile({
    destination: "uploads/",
    maxSize: 2 * 1024 * 1024, // 2MB
    allowedTypes: /jpeg|jpg|png|pdf/
});

router.get('/get-users', getAllUsers);
router.post('/add-users', upload.single("pdf"), createUser);
router.put('/edit-user/:id', upload.single("pdf"), editUser);
router.delete('/delete-user/:id', deleteUser);

// for authentication routes
router.post('/register', registerUser);
router.post('/login', loginUser);


export default router;