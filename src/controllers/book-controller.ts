import { Request, Response } from 'express';
import { books } from '../data/books';
import { BookService } from '../services/book-service';
import { logger } from '../utils/logger';

const bookService = new BookService();

// Task 1: Get all books
export const getAllBooks = async (_req: Request, res: Response): Promise<void> => {
  try {
    const allBooks = await bookService.getAllBooksAsync();
    res.json({
      success: true,
      data: allBooks,
      message: 'Books retrieved successfully',
    });
  } catch (error) {
    logger.error('Error getting all books:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve books',
    });
  }
};

// Task 2: Get book by ISBN
export const getBookByISBN = async (req: Request, res: Response): Promise<void> => {
  try {
    const { isbn } = req.params;
    const book = await bookService.getBookByISBNPromise(isbn);
    
    if (!book) {
      res.status(404).json({
        success: false,
        error: 'Book not found',
      });
      return;
    }

    res.json({
      success: true,
      data: book,
      message: 'Book retrieved successfully',
    });
  } catch (error) {
    logger.error('Error getting book by ISBN:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve book',
    });
  }
};

// Task 3: Get books by author
export const getBooksByAuthor = async (req: Request, res: Response): Promise<void> => {
  try {
    const { author } = req.params;
    const authorBooks = await bookService.getBooksByAuthorPromise(author);
    
    res.json({
      success: true,
      data: authorBooks,
      message: `Books by ${author} retrieved successfully`,
    });
  } catch (error) {
    logger.error('Error getting books by author:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve books by author',
    });
  }
};

// Task 4: Get books by title
export const getBooksByTitle = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title } = req.params;
    const titleBooks = await bookService.getBooksByTitlePromise(title);
    
    res.json({
      success: true,
      data: titleBooks,
      message: `Books with title containing "${title}" retrieved successfully`,
    });
  } catch (error) {
    logger.error('Error getting books by title:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve books by title',
    });
  }
};

// Task 5: Get book reviews
export const getBookReviews = (req: Request, res: Response): Promise<void> => {
  try {
    const { isbn } = req.params;
    const book = books[isbn];
    
    if (!book) {
      res.status(404).json({
        success: false,
        error: 'Book not found',
      });
      return Promise.resolve();
    }

    res.json({
      success: true,
      data: book.reviews,
      message: 'Book reviews retrieved successfully',
    });
    return Promise.resolve();
  } catch (error) {
    logger.error('Error getting book reviews:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve book reviews',
    });
    return Promise.resolve();
  }
};
