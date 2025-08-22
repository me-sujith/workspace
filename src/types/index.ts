import { Request } from 'express';
import { Session, SessionData } from 'express-session';

export interface Book {
  isbn: string;
  title: string;
  author: string;
  reviews: Review[];
}

export interface Review {
  id: string;
  userId: string;
  username: string;
  rating: number;
  comment: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface User {
  id: string;
  username: string;
  password: string;
  email?: string;
  createdAt: Date;
}

export interface AuthRequest extends Request {
  user?: User;
  session: Session & Partial<SessionData> & {
    user?: User;
  };
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}
