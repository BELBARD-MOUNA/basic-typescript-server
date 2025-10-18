import pool from '../config/db.js';

export const getAllUsersService = async () => {
    const result = await pool.query('SELECT * FROM users');
    return result.rows;
};

export const getUserByIdService = async (id) => {
    const result = await pool.query('SELECT * FROM users WHERE id = $1', [id]);
    return result.rows[0];
};

export const createUserService = async (name, email, password, adresse) => {
    const result = await pool.query(
        'INSERT INTO users (name, email, password, adresse) VALUES ($1, $2, $3, $4) RETURNING *',
        [name, email, password, adresse]
    );
    return result.rows[0];
};

export const updateUserService = async (id, name, email, adresse) => {
    const result = await pool.query("UPDATE users SET name = $1, email = $2, adresse = $3 WHERE id = $4 RETURNING *",
        [name, email, adresse, id]
    );
    return result.rows[0];
};

export const deleteUserService = async (id) => {
    const result = await pool.query('DELETE FROM users WHERE id = $1 RETURNING *', [id]);
    return result.rowCount > 0;
};
