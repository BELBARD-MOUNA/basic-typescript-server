import express from 'express';
import {
    register,
    login,
    logout,
    checkAuth
} from '../controllers/authController.js';

const router = express.Router();

// POST /api/auth/register - Inscription
router.post('/auth/register', register);

// POST /api/auth/login - Connexion
router.post('/auth/login', login);

// POST /api/auth/logout - Déconnexion
router.post('/auth/logout', logout);

// GET /api/auth/check - Vérifier si l'utilisateur est connecté
router.get('/auth/check', checkAuth);

export default router;
