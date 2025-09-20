import express from 'express'
import Product from '../models/product.js';
import { createProduct, deleteProduct, getProduct, getSellerProducts, getSingleProduct, updateProduct } from '../controllers/productController.js';
import { protectRoute } from '../middleware/userMiddleware.js';

const router = express.Router();

router.post('/create',protectRoute, createProduct)

router.get("/", getProduct)

router.get('/:id', getSingleProduct);

router.delete("/:id",protectRoute, deleteProduct);

// routes/productRoute.js
router.get("/seller/:sellerId", getSellerProducts);

router.put("/:id", protectRoute, updateProduct);

export default router;