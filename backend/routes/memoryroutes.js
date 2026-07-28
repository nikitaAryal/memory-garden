const express = require("express");
const router = express.Router();

const authenticateToken = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");


const {
    createMemory,
    getAllMemories,
    getMemoryById,
    updateMemory,
    deleteMemory
} = require("../controllers/memoryController");

router.post(
    "/",
    authenticateToken,
    upload.single("image"),
    createMemory
);

router.get("/", authenticateToken, getAllMemories);

router.get("/:id", authenticateToken, getMemoryById);

router.put(
    "/:id",
    authenticateToken,
    upload.single("image"),
    updateMemory
);

router.delete("/:id", authenticateToken, deleteMemory);

module.exports = router;