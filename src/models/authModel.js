import pool from '../config/db.js';
import bcrypt from 'bcrypt';

// Créer un utilisateur avec mot de passe hashé
export const registerUserService = async (name, email, password, adresse = '') => {
    // Hasher le mot de passe
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    
    const result = await pool.query(
        'INSERT INTO users (name, email, password, adresse) VALUES ($1, $2, $3, $4) RETURNING id, name, email, adresse, created_at',
        [name, email, hashedPassword, adresse]
    );
    return result.rows[0];
};

// Trouver un utilisateur par email
export const findUserByEmailService = async (email) => {
    const result = await pool.query(
        'SELECT * FROM users WHERE email = $1',
        [email]
    );
    return result.rows[0];
};

// Vérifier le mot de passe
export const verifyPasswordService = async (plainPassword, hashedPassword) => {
    return await bcrypt.compare(plainPassword, hashedPassword);
};
