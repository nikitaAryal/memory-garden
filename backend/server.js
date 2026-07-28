const express = require("express");
const cors = require("cors");
require("dotenv").config();
require("./config/db");

const authRoutes = require("./routes/authRoutes");
const memoryRoutes = require("./routes/memoryRoutes");


const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/memories", memoryRoutes);

app.get("/", (req, res) => {
    res.send("Memory Garden Backend Running 🌱");
});

const authenticateToken = require("./middleware/authMiddleware");

app.get("/api/test", authenticateToken, (req, res) => {

    res.json({
        message: "Protected route works!",
        user: req.user
    });

});
const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

