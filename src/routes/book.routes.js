const express = require('express');
const { body } = require('express-validator');
const bookController = require('../controllers/book.controller');
const { protect, restrictTo } = require('../middleware/auth.middleware');
const { validate } = require('../middleware/validator');

const router = express.Router();

/**
 * @swagger
 * /books:
 *   get:
 *     tags: [Books]
 *     summary: Get all books
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: List of books
 */
router.get('/', bookController.getAllBooks);
router.get('/:id', bookController.getBookById);

router.post(
  '/',
  protect,
  restrictTo('admin'),
  [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('author').trim().notEmpty().withMessage('Author is required'),
    body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
    body('category').notEmpty().withMessage('Category is required'),
    body('stock').isInt({ min: 0 }).withMessage('Stock must be a non-negative integer')
  ],
  validate,
  bookController.createBook
);

router.put('/:id', protect, restrictTo('admin'), bookController.updateBook);
router.delete('/:id', protect, restrictTo('admin'), bookController.deleteBook);

module.exports = router;