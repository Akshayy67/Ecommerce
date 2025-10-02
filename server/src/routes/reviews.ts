import { Router } from 'express';
import { createReview, getProductReviews } from '../controllers/reviewController';
import { authenticate } from '../middleware/auth';

const router = Router();

// Get reviews for a product (public)
router.get('/products/:id/reviews', getProductReviews);

// Create review (requires authentication)
router.post('/products/:id/reviews', authenticate, createReview);

export default router;
