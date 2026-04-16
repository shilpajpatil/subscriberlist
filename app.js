const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const port = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));


app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});


// MySQL Connection
const db = mysql.createConnection({
    host: 'projectdb.csb02emmelf8.us-east-1.rds.amazonaws.com',
    user: 'admin',
    password: 'projectdb',
    database: 'projectdb'
});

// Connect Database
db.connect((err) => {
    if (err) {
        console.log('Database connection failed:', err);
    } else {
        console.log('Connected to MySQL database');
    }
});

// Home Route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Subscribe Route
app.post('/subscribe', (req, res) => {
    try {
        const firstName = req.body.firstName;
        const lastName = req.body.lastName;
        const email = req.body.email;

        const sql = 'INSERT INTO subscribers (first_name, last_name, email) VALUES (?, ?, ?)';

        db.query(sql, [firstName, lastName, email], (err, result) => {
            if (err) {
                console.log('Error inserting data:', err);
                return res.send('Error saving subscriber data');
            }

            console.log('Subscriber added successfully');
            res.send('Subscription successful');
        });
    } catch (error) {
        console.log('Server Error:', error);
        res.send('Something went wrong');
    }
});

// Start Server
app.listen(3000, '0.0.0.0',() => {
    console.log(`Server running on http://localhost:3000`);
});
