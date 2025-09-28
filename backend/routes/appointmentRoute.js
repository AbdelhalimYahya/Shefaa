import express from "express";
import Appointment from "../models/AppointmentSchema.js";
import auth from "../Auth/AuthMiddleware.js";

const router = express.Router();

// Create a new appointment
router.post("/createAppointment", auth(), async (req, res) => {
    try {
        const { doctor, date, reason } = req.body;
        if (!doctor || !date || !reason)
            return res.status(400).json({ message: "Missing fields" });

        // Validate and parse date to avoid Mongoose cast errors
        const parsedDate = new Date(date);
        if (isNaN(parsedDate)) {
            return res.status(400).json({ message: "Invalid date format" });
        }

        const appointment = await Appointment.create({
            user: req.user.id,
            doctor,
            date: parsedDate,
            reason,
        });

        return res.status(201).json(appointment);
    } catch (error) {
        console.error("Create appointment error:", error);
        return res.status(500).json({ error: "Internal Server Error" });
    }
});

// Get all appointment
router.get("/myAppointments", auth(), async (req, res) => {
    try {
        const appointments = await Appointment.find({ user: req.user.id }).populate("doctor");
        return res.json(appointments);
    } catch (error) {
        console.error("Fetch appointments error:", error);
        return res.status(500).json({ error: "Internal Server Error" });
    }
});

// Delete a specific appointment
router.post("/deleteAppointment/:id", async (req, res) => {
    try {
        const { id } = req.params;
        console.log('Deleting appointment with ID:', id); // Add this for debugging
        
        const appointment = await Appointment.findByIdAndDelete(id);
        if (!appointment) {
            return res.status(404).json({ error: 'Appointment not found' });
        }
        
        res.status(200).json({ message: 'Appointment deleted successfully' });
    } catch (error) {
        console.error('Delete error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

export default router;