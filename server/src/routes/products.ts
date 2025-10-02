import { Router } from 'express';
import {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  getCategories,
} from '../controllers/productController';
import { authenticate, requireAdmin } from '../middleware/auth';
import { adminLimiter } from '../middleware/rateLimit';

const router = Router();

// Public routes
router.get('/', getProducts);
router.get('/categories', getCategories);
router.get('/:id', getProduct);

// Admin routes
router.post('/', authenticate, requireAdmin, adminLimiter, createProduct);
router.put('/:id', authenticate, requireAdmin, adminLimiter, updateProduct);
router.delete('/:id', authenticate, requireAdmin, adminLimiter, deleteProduct);

export default router;
