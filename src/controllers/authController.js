import {
    registerUserService,
    findUserByEmailService,
    verifyPasswordService
} from '../models/authModel.js';

// Fonction utilitaire pour standardiser les réponses
const handleResponse = (res, status, message, data = null) => {
    res.status(status).json({ status, message, data });
};

// Inscription (Register)
export const register = async (req, res, next) => {
    const { name, email, password, adresse } = req.body;
    
    try {
        // Vérifier si l'utilisateur existe déjà
        const existingUser = await findUserByEmailService(email);
        if (existingUser) {
            return handleResponse(res, 400, 'Cet email est déjà utilisé');
        }
        
        // Créer le nouvel utilisateur
        const newUser = await registerUserService(name, email, password, adresse);
        
        // Créer la session
        req.session.userId = newUser.id;
        req.session.userEmail = newUser.email;
        req.session.userName = newUser.name;
        
        handleResponse(res, 201, 'Inscription réussie', {
            user: newUser,
            session: {
                userId: newUser.id,
                userName: newUser.name
            }
        });
    } catch (error) {
        next(error);
    }
};

// Connexion (Login)
export const login = async (req, res, next) => {
    const { email, password } = req.body;
    
    try {
        // Vérifier si l'utilisateur existe
        const user = await findUserByEmailService(email);
        if (!user) {
            return handleResponse(res, 401, 'Email ou mot de passe incorrect');
        }
        
        // Vérifier le mot de passe
        const isPasswordValid = await verifyPasswordService(password, user.password);
        if (!isPasswordValid) {
            return handleResponse(res, 401, 'Email ou mot de passe incorrect');
        }
        
        // Créer la session
        req.session.userId = user.id;
        req.session.userEmail = user.email;
        req.session.userName = user.name;
        
        handleResponse(res, 200, 'Connexion réussie', {
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                adresse: user.adresse
            },
            session: {
                userId: user.id,
                userName: user.name
            }
        });
    } catch (error) {
        next(error);
    }
};

// Déconnexion (Logout)
export const logout = async (req, res, next) => {
    try {
        req.session.destroy((err) => {
            if (err) {
                return handleResponse(res, 500, 'Erreur lors de la déconnexion');
            }
            res.clearCookie('connect.sid');
            handleResponse(res, 200, 'Déconnexion réussie');
        });
    } catch (error) {
        next(error);
    }
};

// Vérifier si l'utilisateur est connecté
export const checkAuth = async (req, res, next) => {
    if (req.session.userId) {
        handleResponse(res, 200, 'Utilisateur authentifié', {
            userId: req.session.userId,
            userName: req.session.userName,
            userEmail: req.session.userEmail
        });
    } else {
        handleResponse(res, 401, 'Non authentifié');
    }
};
