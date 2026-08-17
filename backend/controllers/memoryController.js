const db = require("../config/db");

const fs = require("fs");
const path = require("path");

const createMemory = (req, res) => {

    const {
        title,
        description,
        memory_date,
        location,
        plant_type,
        x_position,
        y_position
    } = req.body;

    const user_id = req.user.id;
    const image = req.file ? req.file.filename : null;

    // Validation
    if (!title || !description || !memory_date) {
        return res.status(400).json({
            message: "Title, description and memory date are required."
        });
    }

    const insertQuery = `
    INSERT INTO memories
    (
        user_id,
        title,
        description,
        memory_date,
        image,
        location,
        plant_type,
        x_position,
        y_position
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
        insertQuery,
        [
            user_id,
            title,
            description,
            memory_date,
            image,
            location || null,
            plant_type || "flower",
            x_position || 0,
            y_position || 0
        ],
        (err, result) => {

            if (err) {
                console.error(err);

                return res.status(500).json({
                    message: "Failed to create memory."
                });
            }

            return res.status(201).json({
                message: "Memory created successfully!",
                memoryId: result.insertId
            });

        }
    );

};

const getAllMemories = (req, res) => {

    const user_id = req.user.id;

    const query = `
    SELECT *
    FROM memories
    WHERE user_id = ?
    ORDER BY memory_date DESC
    `;

    db.query(query, [user_id], (err, results) => {

        if (err) {
            return res.status(500).json({
                message: "Failed to fetch memories."
            });
        }

const memories = results.map(memory => ({
    ...memory,
    image: memory.image
        ? `${req.protocol}://${req.get("host")}/uploads/${memory.image}`
        : null
}));

return res.status(200).json(memories);
    });

};

const getMemoryById = (req, res) => {

    const user_id = req.user.id;
    const memory_id = req.params.id;

    const query = `
    SELECT *
    FROM memories
    WHERE id = ? AND user_id = ?
    `;

    db.query(query, [memory_id, user_id], (err, results) => {

        if (err) {
            return res.status(500).json({
                message: "Failed to fetch memory."
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: "Memory not found."
            });
        }

const memory = {
    ...results[0],
    image: results[0].image
        ? `${req.protocol}://${req.get("host")}/uploads/${results[0].image}`
        : null
};

return res.status(200).json(memory);
    });

};

const updateMemory = (req, res) => {

    const user_id = req.user.id;
    const memory_id = req.params.id;

    const newImage = req.file ? req.file.filename : null;

    const {
        title,
        description,
        memory_date,
        location,
        plant_type,
        x_position,
        y_position
    } = req.body;

    if (!title || !description || !memory_date) {
        return res.status(400).json({
            message: "Title, description and memory date are required."
        });
    }

    const getMemoryQuery = `
        SELECT image
        FROM memories
        WHERE id = ? AND user_id = ?
    `;

    db.query(getMemoryQuery, [memory_id, user_id], (err, results) => {

        if (err) {
            return res.status(500).json({
                message: "Failed to fetch existing memory."
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: "Memory not found."
            });
        }

        const existingImage = results[0].image;

        const imageToSave = newImage || existingImage;

        const updateQuery = `
            UPDATE memories
            SET
                title = ?,
                description = ?,
                memory_date = ?,
                location = ?,
                image = ?,
                plant_type = ?,
                x_position = ?,
                y_position = ?
            WHERE id = ? AND user_id = ?
        `;

        db.query(
            updateQuery,
            [
                title,
                description,
                memory_date,
                location || null,
                imageToSave,
                plant_type || "flower",
                x_position ?? 0,
                y_position ?? 0,
                memory_id,
                user_id
            ],
            (err, result) => {

                if (err) {
                    return res.status(500).json({
                        message: "Failed to update memory."
                    });
                }

                if (newImage && existingImage) {

                    const oldImagePath = path.join(
                        __dirname,
                        "..",
                        "uploads",
                        existingImage
                    );

                    fs.unlink(oldImagePath, (err) => {
                        if (err) {
                            console.log("Old image could not be deleted.");
                        }
                    });

                }

                return res.status(200).json({
                    message: "Memory updated successfully."
                });

            }
        );

    });

};

const updateMemoryPosition = (req, res) => {

    const user_id = req.user.id;
    const memory_id = req.params.id;

    const { x_position, y_position } = req.body;

    const query = `
        UPDATE memories
        SET
            x_position = ?,
            y_position = ?
        WHERE id = ? AND user_id = ?
    `;

    db.query(
        query,
        [
            x_position,
            y_position,
            memory_id,
            user_id
        ],
        (err) => {

            if (err) {
                return res.status(500).json({
                    message: "Failed to move memory."
                });
            }

            res.json({
                message: "Position updated."
            });

        }
    );

};

const deleteMemory = (req, res) => {

    const user_id = req.user.id;
    const memory_id = req.params.id;

    const query = `
    DELETE FROM memories
    WHERE id = ? AND user_id = ?
    `;

    db.query(query, [memory_id, user_id], (err, result) => {

        if (err) {
            return res.status(500).json({
                message: "Failed to delete memory."
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Memory not found."
            });
        }

        return res.status(200).json({
            message: "Memory deleted successfully."
        });

    });

};

module.exports = {
    createMemory,
    getAllMemories, 
    getMemoryById,
    updateMemory,
    updateMemoryPosition,
    deleteMemory
};