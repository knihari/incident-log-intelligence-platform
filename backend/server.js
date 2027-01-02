
const express = require("express");

const app = express();

const PORT = 5000;

// Middleware
app.use(express.json());

// Home API
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to AI Incident & Log Intelligence Platform",
        status: "Backend is running successfully"
    });
});

// Health check API
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "Server is healthy",
        service: "Incident Log Intelligence Backend"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
