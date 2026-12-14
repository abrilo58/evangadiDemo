// console.log("Server is running");

// * step 1: import express and mysql
const express = require("express");
const mysql = require("mysql2/promise");

// step 2: initialize express app

const app = express();

// step 9: middleware to parse JSON request body
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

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

// step 7: create table

app.get('/createTable', async (req, res) => {
        try {
            let createTableQuery = `
            CREATE TABLE IF NOT EXISTS userInfo(
                user_id INT AUTO_INCREMENT PRIMARY KEY,
                user_first_name VARCHAR(255) NULL,
                user_last_name VARCHAR(255) NULL,
                user_email VARCHAR(255) NOT NULL UNIQUE,
                user_batch VARCHAR(255) NOT NULL,
                user_group VARCHAR(255) NOT NULL,
                user_course VARCHAR(255) NOT NULL
            )`;
            let [results] = await myDbconnection.query(createTableQuery);
            console.log(results);
            res.send("Table created successfully");
        } catch (error) {
            console.log("Error creating table:", error);
            // res.status(500).send("Error creating table");
            }
    });


// step 8: insert data

app.post('/createUser', async (req, res) => {
    try {
        console.log(req.body);
        const { user_first_name, user_last_name, user_email, user_batch, user_group, user_course } = req.body;
        let insertQuery = `
        INSERT INTO userInfo (user_first_name, user_last_name, user_email, user_batch, user_group, user_course)
        VALUES (?, ?, ?, ?, ?, ?)`;
        const [results] = await myDbconnection.query(insertQuery, [user_first_name, user_last_name, user_email, user_batch, user_group, user_course]);
        console.log(results);
        res.send("User created successfully");
    } catch (error) {
        console.log("Error inserting data:", error);
        // res.status(500).send("Error inserting data");
    }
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