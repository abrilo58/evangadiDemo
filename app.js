// console.log("Server is running");

// * step 1: import express and mysql
const express = require("express");
const mysql = require("mysql2/promise");

// step 2: initialize express app

const app = express();

// step 3: database configuration

const myDbconnection = mysql.createPool({
    host: "127.0.0.1",
    port: 3307,
    user: "abrilo",
    password: "abrilo@123",
    database: "class_project",
    connectionLimit: 10,
    waitForConnections: true,
    queueLimit: 0,
    allowPublicKeyRetrieval: true,
});



// step 5: creating the database and users (check your note on sublime)

// step 6: test route
app.get('/test', (req, res) => {
    res.send("Backend is running");
});







//step 4: server and db connection setup
async function startServer() {
    try {
        const connection = await myDbconnection.getConnection();
        console.log("Database connected successfully");
        connection.release();
        const PORT = 4000;
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Error connecting to database:", error);
    }
}

startServer();