import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import session from 'express-session';
import pool from './config/db.js'; // Import the database connection

import createUserTable from './data/createUserTable.js';
import createProductTable from './data/createProductTable.js';
import createOrderTable from './data/createOrderTable.js';

import userRoutes from './routes/userRoutes.js'; // Example route import
import productRoutes from './routes/productRoutes.js'; // Product routes
import orderRoutes from './routes/orderRoutes.js'; // Order routes
import authRoutes from './routes/authRoutes.js'; // Auth routes
import errorHandling from './middlewares/errorHandler.js'; // Import error handling middleware

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
    origin: 'http://localhost:3000', // URL de votre frontend
    credentials: true // Permettre l'envoi de cookies
}));
app.use(express.json());

// Configuration des sessions
app.use(session({
    secret: process.env.SESSION_SECRET || 'votre_secret_tres_securise_ici', // À mettre dans .env
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false, // Mettre à true en production avec HTTPS
        httpOnly: true,
        maxAge: 1000 * 60 * 60 * 24 // 24 heures
    }
}));

// Routes
app.use('/api', authRoutes);
app.use('/api', userRoutes);
app.use('/api', productRoutes);
app.use('/api', orderRoutes);

// Error Handling middleware
app.use(errorHandling);

// Create tables if not exist before starting the server
await createUserTable();
await createProductTable();
await createOrderTable();

//Testing POSTGRESQL connection
app.get("/", async (req, res) => {
    const result = await pool.query("SELECT current_database()");
    res.send("The database name is: " + result.rows[0].current_database);
});

// Server Running
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});




 