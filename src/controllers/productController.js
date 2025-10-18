import { 
    createProductService, 
    getAllProductsService, 
    getProductByIdService, 
    updateProductService, 
    deleteProductService 
} from '../models/productModel.js';

// Fonction utilitaire pour standardiser les réponses
const handleResponse = (res, status, message, data = null) => {
    res.status(status).json({ 
        status,
        message,
        data
    });
};

// Créer un nouveau produit
export const createProduct = async (req, res, next) => {
    const { titre, description, prix, quantite_stock, sku } = req.body;
    console.log('Creating product:', { titre, description, prix, quantite_stock, sku });
    try {
        const newProduct = await createProductService(
            titre || '', 
            description || '', 
            prix || 0, 
            quantite_stock || 0, 
            sku || ''
        );
        handleResponse(res, 201, 'Product created successfully', newProduct);
    } catch (error) {
        next(error);
    }
};

// Récupérer tous les produits
export const getAllProducts = async (req, res, next) => {
    try {
        const products = await getAllProductsService();
        handleResponse(res, 200, 'Products fetched successfully', products);
    } catch (error) {
        next(error);
    }
};

// Récupérer un produit par ID
export const getProductById = async (req, res, next) => {
    const { id } = req.params;
    try {
        const product = await getProductByIdService(id);
        if (product) {
            handleResponse(res, 200, 'Product fetched successfully', product);
        } else {
            handleResponse(res, 404, 'Product not found');
        }
    } catch (error) {
        next(error);
    }
};

// Mettre à jour un produit
export const updateProduct = async (req, res, next) => {
    const { id } = req.params;
    const { titre, description, prix, quantite_stock, sku } = req.body;
    try {
        const updatedProduct = await updateProductService(id, titre, description, prix, quantite_stock, sku);
        if (updatedProduct) {
            handleResponse(res, 200, 'Product updated successfully', updatedProduct);
        } else {
            handleResponse(res, 404, 'Product not found');
        }
    } catch (error) {
        next(error);
    }
};

// Supprimer un produit
export const deleteProduct = async (req, res, next) => {
    const { id } = req.params;
    try {
        const deleted = await deleteProductService(id);
        if (deleted) {
            handleResponse(res, 200, 'Product deleted successfully');
        } else {
            handleResponse(res, 404, 'Product not found');
        }
    } catch (error) {
        next(error);
    }
};
