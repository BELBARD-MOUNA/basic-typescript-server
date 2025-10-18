// Middleware pour protéger les routes qui nécessitent une authentification
export const requireAuth = (req, res, next) => {
    if (req.session && req.session.userId) {
        // L'utilisateur est authentifié, continuer
        next();
    } else {
        // L'utilisateur n'est pas authentifié
        res.status(401).json({
            status: 401,
            message: 'Accès refusé. Vous devez être connecté pour accéder à cette ressource.',
            error: 'Unauthorized'
        });
    }
};

// Middleware optionnel pour attacher les infos utilisateur à req
export const attachUser = (req, res, next) => {
    if (req.session && req.session.userId) {
        req.user = {
            id: req.session.userId,
            email: req.session.userEmail,
            name: req.session.userName
        };
    }
    next();
};
