
import { Router } from 'express';
import {
  getAllBooks,
  getBookByISBN,
  getBooksByAuthor,
  getBooksByTitle,
  getBookReviews,
} from '../controllers/book-controller';
import { BookService } from '../services/book-service';

const router = Router();
const bookService = new BookService();

// Task 1: Get all books
router.get('/', getAllBooks);

// Task 2: Get book by ISBN
router.get('/isbn/:isbn', getBookByISBN);

// Task 3: Get books by author
router.get('/author/:author', getBooksByAuthor);

// Task 4: Get books by title
router.get('/title/:title', getBooksByTitle);

// Task 5: Get book reviews
router.get('/:isbn/reviews', getBookReviews);

// Task 10: Get all books using async callback function
router.get('/async', async (_req, res) => {
  try {
    const books = await bookService.getAllBooksAsync();
    res.json({
      success: true,
      data: books,
      message: 'Books retrieved using async callback function'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve books using async callback'
    });
  }
});

// Task 11: Search by ISBN using Promises
router.get('/promise/isbn/:isbn', async (req, res) => {
  try {
    const book = await bookService.getBookByISBNPromise(req.params.isbn);
    if (book) {
      res.json({
        success: true,
        data: book,
        message: 'Book found using Promises'
      });
    } else {
      res.status(404).json({
        success: false,
        error: 'Book not found'
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to search book by ISBN using Promises'
    });
  }
});

// Task 12: Search by Author using Promises
router.get('/promise/author/:author', async (req, res) => {
  try {
    const books = await bookService.getBooksByAuthorPromise(req.params.author);
    res.json({
      success: true,
      data: books,
      message: 'Books found using Promises',
      count: books.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to search books by author using Promises'
    });
  }
});

// Task 13: Search by Title using Promises
router.get('/promise/title/:title', async (req, res) => {
  try {
    const books = await bookService.getBooksByTitlePromise(req.params.title);
    res.json({
      success: true,
      data: books,
      message: 'Books found using Promises',
      count: books.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to search books by title using Promises'
    });
  }
});

// External books search using Axios
router.get('/external/search', async (req, res) => {
  try {
    const query = req.query['q'] as string;
    if (!query) {
      return res.status(400).json({
        success: false,
        error: 'Query parameter "q" is required'
      });
    }
    
    const externalBooks = await bookService.searchExternalBooks(query);
    return res.json({
      success: true,
      data: externalBooks,
      message: 'External books search completed using Axios'
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: 'Failed to search external books'
    });
  }
});

export { router as bookRoutes };
