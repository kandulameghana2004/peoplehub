

const express = require('express');
const cors = require('cors');
const session = require('express-session');
require('dotenv').config();

const db = require('./config/database');
const authRoutes = require('./routes/authroutes');
const employeeRoutes = require('./routes/employeeroutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
    origin: [
        'http://localhost:5500',
        'http://127.0.0.1:5500'
    ],
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Session configuration
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: false,
        maxAge: 1000 * 60 * 60
    }
}));

// Authentication routes
app.use('/api/auth', authRoutes);

// Employee routes
app.use('/api/employees', employeeRoutes);

// Home route
app.get('/', (req, res) => {
    res.send('Welcome to PeopleHub Backend API!');
});

// Database test route
app.get('/api/test-db', (req, res) => {
    db.get('SELECT COUNT(*) AS total FROM employees', [], (error, row) => {
        if (error) {
            return res.status(500).json({
                message: 'Database test failed'
            });
        }

        res.json({
            message: 'Database connected successfully!',
            totalEmployees: row.total
        });
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`PeopleHub server running at http://localhost:${PORT}`);
});
