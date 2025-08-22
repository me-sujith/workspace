import { Router } from 'express';
import { register, login, logout } from '../controllers/auth-controller';

const router = Router();

// Task 6: Register new user
router.post('/register', register);

// Task 7: Login user
router.post('/login', login);

// Logout user
router.post('/logout', logout);

export { router as authRoutes };
