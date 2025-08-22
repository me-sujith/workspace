import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { addUser, findUserByUsername } from '../data/users';
import { User, AuthRequest } from '../types';
import { logger } from '../utils/logger';

// Task 6: Register new user
export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { username, password, email } = req.body as { username?: string; password?: string; email?: string };

    if (!username || !password) {
      res.status(400).json({
        success: false,
        error: 'Username and password are required',
      });
      return;
    }

    // Check if user already exists
    if (findUserByUsername(username)) {
      res.status(409).json({
        success: false,
        error: 'Username already exists',
      });
      return;
    }

    // Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create new user
    const baseUser = {
      id: uuidv4(),
      username,
      password: hashedPassword,
      createdAt: new Date(),
    } as Pick<User, 'id' | 'username' | 'password' | 'createdAt'>;

    const newUser: User = email ? { ...baseUser, email } : (baseUser as User);

    addUser(newUser);

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        id: newUser.id,
        username: newUser.username,
        email: newUser.email,
      },
    });
  } catch (error) {
    logger.error('Error registering user:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to register user',
    });
  }
};

// Task 7: Login user
export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { username, password } = req.body as { username?: string; password?: string };

    if (!username || !password) {
      res.status(400).json({
        success: false,
        error: 'Username and password are required',
      });
      return;
    }

    // Find user
    const user = findUserByUsername(username);
    if (!user) {
      res.status(401).json({
        success: false,
        error: 'Invalid credentials',
      });
      return;
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      res.status(401).json({
        success: false,
        error: 'Invalid credentials',
      });
      return;
    }

    // Create JWT token
    const token = jwt.sign(
      { userId: user.id, username: user.username },
      process.env['JWT_SECRET'] || 'fallback-jwt-secret',
      { expiresIn: '24h' }
    );

    // Set session
    (req as AuthRequest).session.user = user;

    res.json({
      success: true,
      message: 'Login successful',
      data: {
        token,
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
        },
      },
    });
  } catch (error) {
    logger.error('Error logging in user:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to login',
    });
  }
};

// Logout user
export const logout = (req: Request, res: Response): void => {
  try {
    (req as AuthRequest).session.destroy((err) => {
      if (err) {
        logger.error('Error destroying session:', err);
        res.status(500).json({
          success: false,
          error: 'Failed to logout',
        });
        return;
      }

      res.json({
        success: true,
        message: 'Logout successful',
      });
    });
  } catch (error) {
    logger.error('Error logging out user:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to logout',
    });
  }
};



