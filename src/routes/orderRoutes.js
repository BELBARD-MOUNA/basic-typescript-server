import express from 'express';
import {
    getAllOrders,
    createOrder,
    getOrderById,
    updateOrderStatus,
    deleteOrder
} from '../controllers/orderController.js';

const router = express.Router();

// GET /api/orders - Récupérer toutes les commandes
router.get('/orders', getAllOrders);

// POST /api/orders - Créer une nouvelle commande
router.post('/orders', createOrder);

// GET /api/orders/:id - Récupérer une commande par ID
router.get('/orders/:id', getOrderById);

// PUT /api/orders/:id - Mettre à jour le statut d'une commande
router.put('/orders/:id', updateOrderStatus);

// DELETE /api/orders/:id - Supprimer une commande
router.delete('/orders/:id', deleteOrder);

export default router;
