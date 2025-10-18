import {
    createOrderService,
    getAllOrdersService,
    getOrderByIdService,
    updateOrderStatusService,
    deleteOrderService
} from '../models/orderModel.js';
import { getProductByIdService } from '../models/productModel.js';

// Fonction utilitaire pour standardiser les réponses
const handleResponse = (res, status, message, data = null) => {
    res.status(status).json({ status, message, data });
};

// Créer une commande
export const createOrder = async (req, res, next) => {
    const { id_utilisateur, produits } = req.body;
    console.log('Body reçu:', req.body);
    // Vérification que produits est bien un array
    if (!Array.isArray(produits)) {
        return handleResponse(res, 400, 'Le champ "produits" doit être un tableau.');
    }
    // produits = [{ idProduit, quantite }]
    try {
        // Calcul du prix total
        let prix_total = 0;
        for (const item of produits) {
            const product = await getProductByIdService(item.idProduit);
            if (!product) {
                return handleResponse(res, 404, `Produit ID ${item.idProduit} introuvable`);
            }
            prix_total += Number(product.prix) * Number(item.quantite);
        }
        const newOrder = await createOrderService(id_utilisateur, produits, prix_total);
        handleResponse(res, 201, 'Order created successfully', newOrder);
    } catch (error) {
        next(error);
    }
};

// Récupérer toutes les commandes
export const getAllOrders = async (req, res, next) => {
    try {
        const orders = await getAllOrdersService();
        handleResponse(res, 200, 'Orders fetched successfully', orders);
    } catch (error) {
        next(error);
    }
};

// Récupérer une commande par ID
export const getOrderById = async (req, res, next) => {
    const { id } = req.params;
    try {
        const order = await getOrderByIdService(id);
        if (order) {
            handleResponse(res, 200, 'Order fetched successfully', order);
        } else {
            handleResponse(res, 404, 'Order not found');
        }
    } catch (error) {
        next(error);
    }
};

// Mettre à jour le statut d'une commande
export const updateOrderStatus = async (req, res, next) => {
    const { id } = req.params;
    const { statut } = req.body;
    try {
        const updatedOrder = await updateOrderStatusService(id, statut);
        if (updatedOrder) {
            handleResponse(res, 200, 'Order status updated', updatedOrder);
        } else {
            handleResponse(res, 404, 'Order not found');
        }
    } catch (error) {
        next(error);
    }
};

// Supprimer une commande
export const deleteOrder = async (req, res, next) => {
    const { id } = req.params;
    try {
        const deleted = await deleteOrderService(id);
        if (deleted) {
            handleResponse(res, 200, 'Order deleted successfully');
        } else {
            handleResponse(res, 404, 'Order not found');
        }
    } catch (error) {
        next(error);
    }
};
