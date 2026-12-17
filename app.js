
/* =========================================
   CET138 FULL STACK DEVELOPMENT
   Assignment 1 - Portfolio
   Node.js Backend
========================================= */

const express = require("express");
const mysql = require("mysql2/promise");
const path = require("path");
require("dotenv").config();

const app = express();


// 1. Middleware

app.use(express.json({ limit: "10kb" }));

app.use(express.static(path.join(__dirname, "public")));


// 2. MySQL Database Connection

const db = mysql.createPool({

    host: process.env.DB_HOST || "localhost",

    user: process.env.DB_USER || "root",

    password: process.env.DB_PASSWORD || "",

    database: process.env.DB_NAME || "full_stack_development",

    waitForConnections: true,

    connectionLimit: 10,

    queueLimit: 0

});


// 3. API Test Route

app.get("/api", (req, res) => {

    res.json({

        success: true,

        message: "Full Stack Development API is running."

    });

});


// 4. Contact Form API

app.post("/api/contact", async (req, res) => {

    try {

        const { name, email, message } = req.body;

        // Validate input

        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof message !== "string" ||
            !name.trim() ||
            !email.trim() ||
            !message.trim()
        ) {

            return res.status(400).json({

                success: false,

                message: "Please complete all fields."

            });

        }


        // Clean input data

        const cleanName = name.trim();

        const cleanEmail = email.trim();

        const cleanMessage = message.trim();


        // Check input length and email format

        if (
            cleanName.length > 100 ||
            cleanEmail.length > 150 ||
            cleanMessage.length > 5000 ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)
        ) {

            return res.status(400).json({

                success: false,

                message: "Please enter valid details."

            });

        }


        // Insert data into MySQL

        const sql = `

            INSERT INTO contacts (name, email, message)

            VALUES (?, ?, ?)

        `;


        const [result] = await db.execute(sql, [

            cleanName,

            cleanEmail,

            cleanMessage

        ]);


        // Send successful response

        res.status(201).json({

            success: true,

            message: "Your message was saved successfully.",

            contactId: result.insertId

        });


    } catch (error) {

        console.error("Contact form error:", error.message);

        res.status(500).json({

            success: false,

            message: "A server error occurred. Please try again later."

        });

    }

});


// 5. Server Configuration

const PORT = process.env.PORT || 3000;


// 6. Start Server and Check Database

async function startServer() {

    try {

        const connection = await db.getConnection();

        console.log("Connected to MySQL database successfully.");

        connection.release();


        app.listen(PORT, () => {

            console.log(
                `Server running at http://localhost:${PORT}`
            );

        });


    } catch (error) {

        console.error(
            "Could not connect to MySQL:",
            error.message
        );

        process.exit(1);

    }

}


// Start Application

startServer();
