import { Response } from 'express';
import { books } from '../data/books';
import { AuthRequest, Review } from '../types';
import { logger } from '../utils/logger';
import { v4 as uuidv4 } from 'uuid';

// Task 8: Add/Modify review
export const addReview = (req: AuthRequest, res: Response): void => {
  try {
    const { isbn, rating, comment } = req.body;
    const user = req.user!;

    if (!isbn || !rating || !comment) {
      res.status(400).json({
        success: false,
        error: 'ISBN, rating, and comment are required',
      });
      return;
    }

    if (rating < 1 || rating > 5) {
      res.status(400).json({
        success: false,
        error: 'Rating must be between 1 and 5',
      });
      return;
    }

    const book = books[isbn];
    if (!book) {
      res.status(404).json({
        success: false,
        error: 'Book not found',
      });
      return;
    }

    // Check if user already reviewed this book
    const existingReviewIndex = book.reviews.findIndex(
      (review) => review.userId === user.id
    );

    const reviewData: Review = {
      id: uuidv4(),
      userId: user.id,
      username: user.username,
      rating,
      comment,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    if (existingReviewIndex !== -1) {
      // Update existing review
      reviewData.id = book.reviews[existingReviewIndex].id;
      reviewData.createdAt = book.reviews[existingReviewIndex].createdAt;
      book.reviews[existingReviewIndex] = reviewData;
    } else {
      // Add new review
      book.reviews.push(reviewData);
    }

    res.status(201).json({
      success: true,
      message:
        existingReviewIndex !== -1
          ? 'Review updated successfully'
          : 'Review added successfully',
      data: reviewData,
    });
  } catch (error) {
    logger.error('Error adding/updating review:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to add/update review',
    });
  }
};

// Update review
export const updateReview = (req: AuthRequest, res: Response): void => {
  try {
    const { reviewId } = req.params;
    const { rating, comment } = req.body;
    const user = req.user!;

    if (!rating || !comment) {
      res.status(400).json({
        success: false,
        error: 'Rating and comment are required',
      });
      return;
    }

    if (rating < 1 || rating > 5) {
      res.status(400).json({
        success: false,
        error: 'Rating must be between 1 and 5',
      });
      return;
    }

    // Find the review across all books
    let foundReview: Review | null = null;
    let foundBook = null;

    for (const book of Object.values(books)) {
      const review = book.reviews.find((r) => r.id === reviewId);
      if (review) {
        foundReview = review;
        foundBook = book;
        break;
      }
    }

    if (!foundReview || !foundBook) {
      res.status(404).json({
        success: false,
        error: 'Review not found',
      });
      return;
    }

    // Check if the review belongs to the authenticated user
    if (foundReview.userId !== user.id) {
      res.status(403).json({
        success: false,
        error: 'You can only update your own reviews',
      });
      return;
    }

    // Update the review
    foundReview.rating = rating;
    foundReview.comment = comment;
    foundReview.updatedAt = new Date();

    res.json({
      success: true,
      message: 'Review updated successfully',
      data: foundReview,
    });
  } catch (error) {
    logger.error('Error updating review:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update review',
    });
  }
};

// Task 9: Delete review
export const deleteReview = (req: AuthRequest, res: Response): void => {
  try {
    const { reviewId } = req.params;
    const user = req.user!;

    // Find the review across all books
    let foundReviewIndex = -1;
    let foundBook = null;

    for (const book of Object.values(books)) {
      const reviewIndex = book.reviews.findIndex((r) => r.id === reviewId);
      if (reviewIndex !== -1) {
        foundReviewIndex = reviewIndex;
        foundBook = book;
        break;
      }
    }

    if (foundReviewIndex === -1 || !foundBook) {
      res.status(404).json({
        success: false,
        error: 'Review not found',
      });
      return;
    }

    const review = foundBook.reviews[foundReviewIndex];

    // Check if the review belongs to the authenticated user
    if (review.userId !== user.id) {
      res.status(403).json({
        success: false,
        error: 'You can only delete your own reviews',
      });
      return;
    }

    // Delete the review
    foundBook.reviews.splice(foundReviewIndex, 1);

    res.json({
      success: true,
      message: 'Review deleted successfully',
    });
  } catch (error) {
    logger.error('Error deleting review:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to delete review',
    });
  }
};
