import pool from '../config/db.js';

// Récupérer tous les produits
export const getAllProductsService = async () => {
    const result = await pool.query('SELECT * FROM products ORDER BY id DESC');
    return result.rows;
};

// Récupérer un produit par ID
export const getProductByIdService = async (id) => {
    const result = await pool.query('SELECT * FROM products WHERE id = $1', [id]);
    return result.rows[0];
};

// Créer un nouveau produit
export const createProductService = async (titre, description, prix, quantite_stock, sku) => {
    const result = await pool.query(
        'INSERT INTO products (titre, description, prix, quantite_stock, sku) VALUES ($1, $2, $3, $4, $5) RETURNING *',
        [titre, description, prix, quantite_stock, sku]
    );
    return result.rows[0];
};

// Mettre à jour un produit
export const updateProductService = async (id, titre, description, prix, quantite_stock, sku) => {
    const result = await pool.query(
        'UPDATE products SET titre = $1, description = $2, prix = $3, quantite_stock = $4, sku = $5 WHERE id = $6 RETURNING *',
        [titre, description, prix, quantite_stock, sku, id]
    );
    return result.rows[0];
};
 
// Supprimer un produit
export const deleteProductService = async (id) => {
    const result = await pool.query('DELETE FROM products WHERE id = $1 RETURNING *', [id]);
    return result.rowCount > 0;
};

// Mettre à jour uniquement le stock (utile pour les commandes)
export const updateStockService = async (id, quantite) => {
    const result = await pool.query(
        'UPDATE products SET quantite_stock = $1 WHERE id = $2 RETURNING *',
        [quantite, id]
    );
    return result.rows[0];
};
