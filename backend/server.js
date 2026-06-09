const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // Allows parsing of JSON data

// 1. Connect to MongoDB Atlas
// (Replace the string below with your actual connection string, or use an environment variable)
const mongoURI = process.env.MONGO_URI || "YOUR_MONGODB_CONNECTION_STRING_HERE";

mongoose.connect(mongoURI)
  .then(() => console.log("Connected successfully to MongoDB Atlas!"))
  .catch(err => console.error("Database connection error:", err));

// 2. Define the Schema and Model for your 'contacts' collection
const contactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  message: { type: String, required: true },
  date: { type: Date, default: Date.now }
});

// Mongoose automatically looks for the plural, lowercase collection name: 'contacts'
const Contact = mongoose.model('Contact', contactSchema);

// 3. Create the API Route to receive form submissions
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Create a new document instance
    const newContact = new Contact({ name, email, message });

    // Save it to your MongoDB database
    await newContact.save();

    res.status(201).json({ success: true, message: "Message saved successfully!" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});