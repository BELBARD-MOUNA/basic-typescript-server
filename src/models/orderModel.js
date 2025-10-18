import pool from '../config/db.js';

// Récupérer toutes les commandes
export const getAllOrdersService = async () => {
    const result = await pool.query('SELECT * FROM orders ORDER BY id DESC');
    return result.rows;
};

// Récupérer une commande par ID
export const getOrderByIdService = async (id) => {
    const result = await pool.query('SELECT * FROM orders WHERE id = $1', [id]);
    return result.rows[0];
};

// Créer une nouvelle commande
export const createOrderService = async (id_utilisateur, produits, prix_total, statut = 'en attente') => {
    const result = await pool.query(
        'INSERT INTO orders (id_utilisateur, produits, prix_total, statut) VALUES ($1, $2, $3, $4) RETURNING *',
        [id_utilisateur, JSON.stringify(produits), prix_total, statut]
    );
    return result.rows[0];
};

// Mettre à jour le statut d'une commande
export const updateOrderStatusService = async (id, statut) => {
    const result = await pool.query(
        'UPDATE orders SET statut = $1 WHERE id = $2 RETURNING *',
        [statut, id]
    );
    return result.rows[0];
};

// Supprimer une commande
export const deleteOrderService = async (id) => {
    const result = await pool.query('DELETE FROM orders WHERE id = $1 RETURNING *', [id]);
    return result.rowCount > 0;
};
