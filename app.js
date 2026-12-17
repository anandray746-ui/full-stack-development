
/* ============================================
   CET138 FULL STACK DEVELOPMENT
   Assignment 1 - Developer Portfolio
   Node.js + Express + MySQL Backend
   Local Hosting: XAMPP
   Online Hosting: Railway + MySQL
============================================ */

const express = require("express");
const mysql = require("mysql2/promise");
const path = require("path");
require("dotenv").config();

const app = express();

// ============================================
// 1. SERVER CONFIGURATION
// ============================================

const PORT = process.env.PORT || 3000;

// ============================================
// 2. MIDDLEWARE
// ============================================

app.use(express.json({ limit: "10kb" }));

app.use(express.urlencoded({
    extended: true,
    limit: "10kb"
}));

// ============================================
// 3. STATIC WEBSITE FILES
// ============================================

app.use(express.static(path.join(__dirname, "public")));

// ============================================
// 4. MYSQL DATABASE CONNECTION
// ============================================

const db = mysql.createPool({

    host: process.env.DB_HOST || "localhost",

    port: Number(process.env.DB_PORT || 3306),

    user: process.env.DB_USER || "root",

    password: process.env.DB_PASSWORD || "",

    database: process.env.DB_NAME || "full_stack_development",

    // Railway MySQL caching_sha2_password authentication
    allowPublicKeyRetrieval: true,

    // Enable TLS when configured
    ssl: process.env.DB_SSL === "true"
        ? {
            minVersion: "TLSv1.2",
            rejectUnauthorized: true
        }
        : undefined,

    waitForConnections: true,

    connectionLimit: 10,

    queueLimit: 0,

    enableKeepAlive: true

});

// ============================================
// 5. HOME PAGE
// ============================================

app.get("/", (req, res) => {

    res.sendFile(
        path.join(__dirname, "public", "index.html")
    );

});

// ============================================
// 6. API HEALTH CHECK
// ============================================

app.get("/api", (req, res) => {

    res.status(200).json({

        success: true,

        message: "CET138 Portfolio API is running."

    });

});

// ============================================
// 7. DATABASE CONNECTION TEST
// ============================================

app.get("/api/db-status", async (req, res) => {

    let connection;

    try {

        connection = await db.getConnection();

        await connection.ping();

        res.status(200).json({

            success: true,

            message: "Database connected successfully."

        });

    } catch (error) {

        console.error(
            "Database connection error:",
            error.message
        );

        res.status(503).json({

            success: false,

            message: "Database connection is unavailable."

        });

    } finally {

        if (connection) {
            connection.release();
        }

    }

});

// ============================================
// 8. CONTACT FORM API
// ============================================

app.post("/api/contact", async (req, res) => {

    try {

        const { name, email, message } = req.body;

        // Check required fields

        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof message !== "string"
        ) {

            return res.status(400).json({

                success: false,

                message: "Please complete all fields."

            });

        }

        // Remove unnecessary spaces

        const cleanName = name.trim();

        const cleanEmail = email.trim();

        const cleanMessage = message.trim();

        // Validate empty fields

        if (
            !cleanName ||
            !cleanEmail ||
            !cleanMessage
        ) {

            return res.status(400).json({

                success: false,

                message: "All fields are required."

            });

        }

        // Validate field lengths

        if (
            cleanName.length > 100 ||
            cleanEmail.length > 150 ||
            cleanMessage.length > 5000
        ) {

            return res.status(400).json({

                success: false,

                message: "Your submitted information is too long."

            });

        }

        // Validate email address

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(cleanEmail)) {

            return res.status(400).json({

                success: false,

                message: "Please enter a valid email address."

            });

        }

        // Insert contact information into database

        const sql = `
            INSERT INTO contacts
            (name, email, message)
            VALUES (?, ?, ?)
        `;

        const [result] = await db.execute(sql, [

            cleanName,

            cleanEmail,

            cleanMessage

        ]);

        // Successful response

        res.status(201).json({

            success: true,

            message: "Your message was saved successfully!",

            contactId: result.insertId

        });

    } catch (error) {

        console.error(
            "Contact form error:",
            error.message
        );

        res.status(500).json({

            success: false,

            message: "Unable to save your message. Please try again."

        });

    }

});

// ============================================
// 9. INVALID API ROUTE
// ============================================

app.use("/api", (req, res) => {

    res.status(404).json({

        success: false,

        message: "API endpoint not found."

    });

});

// ============================================
// 10. GENERAL ERROR HANDLER
// ============================================

app.use((error, req, res, next) => {

    console.error("Server error:", error.message);

    res.status(500).json({

        success: false,

        message: "An unexpected server error occurred."

    });

});

// ============================================
// 11. START SERVER
// ============================================

app.listen(PORT, "0.0.0.0", async () => {

    console.log("----------------------------------");

    console.log("CET138 Portfolio Server Started");

    console.log(`Server running on port ${PORT}`);

    console.log("----------------------------------");

    // Check database connection

    let connection;

    try {

        connection = await db.getConnection();

        await connection.ping();

        console.log(
            "MySQL database connected successfully."
        );

    } catch (error) {

        console.error(
            "Database connection failed:",
            error.message
        );

    } finally {

        if (connection) {
            connection.release();
        }

    }

});
