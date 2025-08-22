import { Router } from 'express';
import {
  addReview,
  updateReview,
  deleteReview,
} from '../controllers/review-controller';
import { authenticateToken } from '../middleware/auth-middleware';

const router = Router();

// Task 8: Add/Modify review (authenticated users only)
router.post('/', authenticateToken, addReview);
router.put('/:reviewId', authenticateToken, updateReview);

// Task 9: Delete review (authenticated users only)
router.delete('/:reviewId', authenticateToken, deleteReview);

export { router as reviewRoutes };
