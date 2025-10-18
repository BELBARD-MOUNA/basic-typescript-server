import pool from '../config/db.js';

const createUserTable = async () => {
    const queryText = `
    CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        adresse TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    `;
    try {
        // 1) Create the table if it doesn't exist
        await pool.query(queryText);

        // 2) Ensure columns exist even when the table was created earlier without them
        // Add missing columns safely
        await pool.query("ALTER TABLE users ADD COLUMN IF NOT EXISTS password VARCHAR(255);");
        await pool.query("ALTER TABLE users ADD COLUMN IF NOT EXISTS adresse TEXT;");

        // 3) Backfill and enforce NOT NULL on password
        await pool.query("UPDATE users SET password = '' WHERE password IS NULL;");
        await pool.query("ALTER TABLE users ALTER COLUMN password SET NOT NULL;");

        console.log('User table created/updated successfully');
    } catch (error) {
        console.error('Error creating user table:', error);
    }
};

export default createUserTable;