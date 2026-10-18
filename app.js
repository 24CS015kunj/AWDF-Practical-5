require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const app = express();

const logger = require("./middleware/logger");
const errorHandler = require("./middleware/errorHandler");
const taskRoutes = require("./routes/taskRoutes");

// Middleware
app.use(express.json());

app.use(logger);

// MongoDB Connection String (Replace with your Atlas connection string or local MongoDB URI)
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/taskdb";

mongoose.connect(MONGODB_URI)
    .then(() => {
        console.log("MongoDB connected successfully");
    })
    .catch((error) => {
        console.log("MongoDB connection failed:", error.message);
    });

// Routes (Supports both /tasks and /taskes)
app.use("/tasks", taskRoutes);
app.use("/taskes", taskRoutes);

// 404 Handler
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

// Global Error Handler
app.use(errorHandler);

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
