import { Router } from 'express';
import {
  createOrder,
  getOrders,
  getOrder,
  getAllOrders,
} from '../controllers/orderController';
import { authenticate, requireAdmin } from '../middleware/auth';

const router = Router();

// All order routes require authentication
router.use(authenticate);

router.post('/', createOrder);
router.get('/', getOrders);
router.get('/all', requireAdmin, getAllOrders);
router.get('/:id', getOrder);

export default router;
