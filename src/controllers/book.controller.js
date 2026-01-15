const Book = require('../models/Book.model');
const ApiError = require('../utils/ApiError');
const cacheService = require('../services/cache.service');

exports.getAllBooks = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 20,
      sort = '-createdAt',
      category,
      minPrice,
      maxPrice,
      search,
      featured
    } = req.query;

    // Build query
    const query = { isActive: true };

    if (category) query.category = category;
    if (featured) query.isFeatured = featured === 'true';
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    if (search) {
      query.$text = { $search: search };
    }

    // Check cache
    const cacheKey = `books:${JSON.stringify(query)}:${page}:${limit}:${sort}`;
    const cachedBooks = await cacheService.get(cacheKey);

    if (cachedBooks) {
      return res.json({
        status: 'success',
        cached: true,
        data: cachedBooks
      });
    }

    // Execute query
    const skip = (page - 1) * limit;
    const books = await Book.find(query)
      .sort(sort)
      .skip(skip)
      .limit(Number(limit))
      .select('-__v');

    const total = await Book.countDocuments(query);

    const result = {
      books,
      pagination: {
        currentPage: Number(page),
        totalPages: Math.ceil(total / limit),
        totalBooks: total,
        limit: Number(limit)
      }
    };

    // Cache for 5 minutes
    await cacheService.set(cacheKey, result, 300);

    res.json({
      status: 'success',
      data: result
    });
  } catch (error) {
    next(error);
  }
};

exports.getBookById = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Check cache
    const cacheKey = `book:${id}`;
    const cachedBook = await cacheService.get(cacheKey);

    if (cachedBook) {
      return res.json({
        status: 'success',
        cached: true,
        data: cachedBook
      });
    }

    const book = await Book.findById(id);

    if (!book || !book.isActive) {
      throw new ApiError('Book not found', 404);
    }

    // Cache for 10 minutes
    await cacheService.set(cacheKey, book, 600);

    res.json({
      status: 'success',
      data: book
    });
  } catch (error) {
    next(error);
  }
};

exports.createBook = async (req, res, next) => {
  try {
    const book = await Book.create(req.body);

    // Invalidate cache
    await cacheService.deletePattern('books:*');

    res.status(201).json({
      status: 'success',
      data: book
    });
  } catch (error) {
    next(error);
  }
};

exports.updateBook = async (req, res, next) => {
  try {
    const { id } = req.params;

    const book = await Book.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true
    });

    if (!book) {
      throw new ApiError('Book not found', 404);
    }

    // Invalidate cache
    await cacheService.delete(`book:${id}`);
    await cacheService.deletePattern('books:*');

    res.json({
      status: 'success',
      data: book
    });
  } catch (error) {
    next(error);
  }
};

exports.deleteBook = async (req, res, next) => {
  try {
    const { id } = req.params;

    const book = await Book.findByIdAndUpdate(
      id,
      { isActive: false },
      { new: true }
    );

    if (!book) {
      throw new ApiError('Book not found', 404);
    }

    // Invalidate cache
    await cacheService.delete(`book:${id}`);
    await cacheService.deletePattern('books:*');

    res.status(204).json({
      status: 'success',
      data: null
    });
  } catch (error) {
    next(error);
  }
};