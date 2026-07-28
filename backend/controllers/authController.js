const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


// ================= REGISTER =================

const register = (req, res) => {

    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({
            message: "All fields are required."
        });
    }

    const checkEmailQuery =
        "SELECT * FROM users WHERE email = ?";

    db.query(checkEmailQuery, [email], async (err, results) => {

        if (err) {
            return res.status(500).json({
                message: "Database error",
                error: err.message
            });
        }

        if (results.length > 0) {
            return res.status(400).json({
                message: "Email already registered."
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const insertUserQuery = `
        INSERT INTO users(name,email,password)
        VALUES(?,?,?)
        `;

        db.query(
            insertUserQuery,
            [name, email, hashedPassword],
            (err, result) => {

                if (err) {
                    return res.status(500).json({
                        message: "Registration failed."
                    });
                }

                return res.status(201).json({
                    message: "User registered successfully.",
                    userId: result.insertId
                });

            }
        );

    });

};


// ================= LOGIN =================

const login = (req, res) => {

    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            message: "Email and password are required."
        });
    }

    const query =
        "SELECT * FROM users WHERE email = ?";

    db.query(query, [email], async (err, results) => {

        if (err) {
            return res.status(500).json({
                message: "Database error."
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: "User not found."
            });
        }

        const user = results[0];

        const passwordMatch =
            await bcrypt.compare(password, user.password);

        if (!passwordMatch) {
            return res.status(401).json({
                message: "Incorrect password."
            });
        }

        const token = jwt.sign(

            {
                id: user.id,
                email: user.email
            },

            process.env.JWT_SECRET,

            {
                expiresIn: "7d"
            }

        );

        return res.status(200).json({

            message: "Login successful.",

            token: token,

            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }

        });

    });

};


module.exports = {
    register,
    login
};