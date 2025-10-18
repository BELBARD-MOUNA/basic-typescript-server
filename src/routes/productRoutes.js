import express from 'express';
import { 
    getAllProducts, 
    createProduct, 
    getProductById, 
    updateProduct, 
    deleteProduct
} from '../controllers/productController.js';

const router = express.Router();

// GET /api/products - Récupérer tous les produits
router.get('/products', getAllProducts);

// POST /api/products - Créer un nouveau produit
router.post('/products', createProduct);

// GET /api/products/:id - Récupérer un produit par ID
router.get('/products/:id', getProductById);

// PUT /api/products/:id - Mettre à jour un produit
router.put('/products/:id', updateProduct);

// DELETE /api/products/:id - Supprimer un produit
router.delete('/products/:id', deleteProduct);

export default router;