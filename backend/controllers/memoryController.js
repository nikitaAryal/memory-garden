const db = require("../config/db");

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
        location,
        plant_type,
        x_position,
        y_position
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
        insertQuery,
        [
            user_id,
            title,
            description,
            memory_date,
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

        return res.status(200).json(results);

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

        return res.status(200).json(results[0]);

    });

};

const updateMemory = (req, res) => {

    const user_id = req.user.id;
    const memory_id = req.params.id;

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

    const query = `
    UPDATE memories
    SET
        title = ?,
        description = ?,
        memory_date = ?,
        location = ?,
        plant_type = ?,
        x_position = ?,
        y_position = ?
    WHERE id = ? AND user_id = ?
    `;

    db.query(
        query,
        [
            title,
            description,
            memory_date,
            location,
            plant_type,
            x_position,
            y_position,
            memory_id,
            user_id
        ],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    message: "Failed to update memory."
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "Memory not found."
                });
            }

            return res.status(200).json({
                message: "Memory updated successfully."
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
    deleteMemory
};