const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const nodemailer = require('nodemailer');

const app = express();
const PORT = 5000;

// 1. Enable CORS and JSON parsing
app.use(cors());
app.use(express.json());

// 2. Hardcoded Configuration (Simple Mode)
const MONGO_URI = "mongodb+srv://samiksham024_db_user:24sami@cluster0.x35nrux.mongodb.net/?appName=Cluster0";
const EMAIL_USER = "samiksham024@gmail.com";
const EMAIL_PASS = "madhusudan24$";

// 3. Connect to MongoDB
console.log("--- Starting Server (Simple Mode) ---");
console.log("Connecting to MongoDB...");

const clientOptions = { serverApi: { version: '1', strict: true, deprecationErrors: true } };

async function connectDB() {
    try {
        await mongoose.connect(MONGO_URI, clientOptions);
        await mongoose.connection.db.admin().command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } catch (err) {
        console.error("❌ ERROR: MongoDB Connection Failed:", err);
    }
}
connectDB();

// 4. Booking Model
const BookingSchema = new mongoose.Schema({
    name: String,
    email: String,
    phone: String,
    service: String,
    message: String,
    date: { type: Date, default: Date.now }
});
const Booking = mongoose.model('Booking', BookingSchema);

// 5. Email Transporter (REMOVED - Handled by Frontend via Web3Forms)
// const transporter = ...

// 6. Test Route
app.get('/', (req, res) => {
    res.send('Server is working perfectly (MongoDB Only)!');
});

// 7. Booking Route
app.post('/api/book', async (req, res) => {
    console.log("📨 New Booking Request Received:", req.body);

    try {
        const { name, email, phone, service, message } = req.body;

        // Step 1: Save to Database
        const newBooking = new Booking({ name, email, phone, service, message });
        await newBooking.save();
        console.log("✅ Booking saved to Database.");

        // Return Success (Email handled by frontend)
        res.status(201).json({ message: 'Booking Successful!' });

    } catch (error) {
        console.error("❌ Server Error:", error);
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

// 8. Start Server
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
