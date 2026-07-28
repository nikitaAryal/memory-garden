const express = require("express");
const router = express.Router();

const authenticateToken = require("../middleware/authMiddleware");

const {
    createMemory,
    getAllMemories,
    getMemoryById,
    updateMemory,
    deleteMemory
} = require("../controllers/memoryController");

router.post("/", authenticateToken, createMemory);

router.get("/", authenticateToken, getAllMemories);

router.get("/:id", authenticateToken, getMemoryById);

router.get("/:id", authenticateToken, updateMemory);

router.get("/:id", authenticateToken, deleteMemory);

module.exports = router;