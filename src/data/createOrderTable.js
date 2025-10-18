import pool from '../config/db.js';

const createOrderTable = async () => {
    const queryText = `
    CREATE TABLE IF NOT EXISTS orders (
        id SERIAL PRIMARY KEY,
        id_utilisateur INTEGER REFERENCES users(id) ON DELETE CASCADE,
        produits JSONB NOT NULL,
        date_commande TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        statut VARCHAR(50) DEFAULT 'en attente',
        prix_total DECIMAL(10, 2) NOT NULL
    );
    `;
    try {
        await pool.query(queryText);
        console.log('Order table created successfully');
    } catch (error) {
        console.error('Error creating order table:', error);
    }
};

export default createOrderTable;
