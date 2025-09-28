import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import User from './routes/userRoute.js';
import Doctor from './routes/doctorRoute.js';
import AppointmentRoutes from './routes/appointmentRoute.js';

const app = express();
app.use(express.json());

dotenv.config();

const PORT = process.env.PORT || 5003;

app.use(cors());
app.use('/user', User);
app.use('/doctor', Doctor);
app.use('/appointment', AppointmentRoutes);
app.use('/files', express.static("uploads"));

connectDB();

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

app.get('/', (req, res) => {
    res.send('Hello World!');
});