import { Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { findUserByUsername } from '../data/users';
import { AuthRequest } from '../types';
import { logger } from '../utils/logger';

export const authenticateToken = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
      res.status(401).json({
        success: false,
        error: 'Access token required',
      });
      return;
    }

    jwt.verify(
      token,
      process.env['JWT_SECRET'] || 'fallback-jwt-secret',
      (err: any, decoded: any) => {
        if (err) {
          logger.error('JWT verification error:', err);
          res.status(403).json({
            success: false,
            error: 'Invalid or expired token',
          });
          return;
        }

        // Find user and attach to request
        const user = findUserByUsername(decoded.username);
        if (!user) {
          res.status(403).json({
            success: false,
            error: 'User not found',
          });
          return;
        }

        req.user = user;
        next();
      }
    );
  } catch (error) {
    logger.error('Auth middleware error:', error);
    res.status(500).json({
      success: false,
      error: 'Authentication error',
    });
  }
};
