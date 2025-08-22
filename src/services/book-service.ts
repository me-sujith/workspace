import axios from 'axios';
import { books } from '../data/books';
import { Book } from '../types';

export class BookService {
  // Task 10: Get all books using async callback function
  async getAllBooksAsync(): Promise<Book[]> {
    return new Promise((resolve, reject) => {
      try {
        // Simulate async operation
        setTimeout(() => {
          const allBooks = Object.values(books);
          resolve(allBooks);
        }, 100);
      } catch (error) {
        reject(error);
      }
    });
  }

  // Task 11: Search by ISBN using Promises
  getBookByISBNPromise(isbn: string): Promise<Book | null> {
    return new Promise((resolve, reject) => {
      try {
        setTimeout(() => {
          const book = books[isbn] || null;
          resolve(book);
        }, 100);
      } catch (error) {
        reject(error);
      }
    });
  }

  // Task 12: Search by Author using Promises
  getBooksByAuthorPromise(author: string): Promise<Book[]> {
    return new Promise((resolve, reject) => {
      try {
        setTimeout(() => {
          const authorBooks = Object.values(books).filter((book) =>
            book.author.toLowerCase().includes(author.toLowerCase())
          );
          resolve(authorBooks);
        }, 100);
      } catch (error) {
        reject(error);
      }
    });
  }

  // Task 13: Search by Title using Promises
  getBooksByTitlePromise(title: string): Promise<Book[]> {
    return new Promise((resolve, reject) => {
      try {
        setTimeout(() => {
          const titleBooks = Object.values(books).filter((book) =>
            book.title.toLowerCase().includes(title.toLowerCase())
          );
          resolve(titleBooks);
        }, 100);
      } catch (error) {
        reject(error);
      }
    });
  }

  // External API integration using Axios (bonus feature)
  async searchExternalBooks(query: string): Promise<any> {
    try {
      // Example: Google Books API
      const response = await axios.get(
        `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}`
      );
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch external books');
    }
  }
}
