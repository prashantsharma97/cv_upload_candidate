import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import userRoutes from './routes/userRoutes.js';
import connectDB from './config/db.js';


const app = express();
const PORT = process.env.PORT || 3000;
connectDB();
// Middleware
app.use(bodyParser.json());
app.use(cors());

app.use('/api',userRoutes);
app.use("/uploads", express.static("uploads"));


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})

