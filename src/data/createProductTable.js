import pool from '../config/db.js';

const createProductTable = async () => {
    const queryText = `
    CREATE TABLE IF NOT EXISTS products (
        id SERIAL PRIMARY KEY,
        titre VARCHAR(200) NOT NULL,
        description TEXT,
        prix DECIMAL(10, 2) NOT NULL,
        quantite_stock INTEGER NOT NULL DEFAULT 0,
        sku VARCHAR(100) UNIQUE NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    `;
    try {
        await pool.query(queryText);
        console.log('Product table created successfully');
    } catch (error) {
        console.error('Error creating Product Table:', error);
    }
};

export default createProductTable;
