const Order = require('../models/Order.model');
const Book = require('../models/Book.model');
const ApiError = require('../utils/ApiError');
const paymentService = require('../services/payment.service');

exports.createOrder = async (req, res, next) => {
  try {
    const { items, shippingAddress, paymentMethod } = req.body;

    if (!items || items.length === 0) {
      throw new ApiError('No order items provided', 400);
    }

    // Validate and calculate order
    let subtotal = 0;
    const orderItems = [];

    for (const item of items) {
      const book = await Book.findById(item.book);
      
      if (!book || !book.isActive) {
        throw new ApiError(`Book ${item.book} not found`, 404);
      }

      if (book.stock < item.quantity) {
        throw new ApiError(`Insufficient stock for ${book.title}`, 400);
      }

      const itemPrice = book.discountPrice || book.price;
      subtotal += itemPrice * item.quantity;

      orderItems.push({
        book: book._id,
        title: book.title,
        quantity: item.quantity,
        price: itemPrice
      });

      // Update stock
      book.stock -= item.quantity;
      await book.save();
    }

    const taxAmount = subtotal * 0.1; // 10% tax
    const shippingCost = subtotal > 50 ? 0 : 5.99;
    const totalAmount = subtotal + taxAmount + shippingCost;

    // Create order
    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      shippingAddress,
      paymentMethod,
      subtotal,
      taxAmount,
      shippingCost,
      totalAmount
    });

    // Process payment
    if (paymentMethod !== 'cash_on_delivery') {
      const paymentResult = await paymentService.processPayment({
        amount: totalAmount,
        currency: 'usd',
        orderId: order._id
      });

      order.paymentResult = paymentResult;
      order.isPaid = true;
      order.paidAt = new Date();
      await order.save();
    }

    res.status(201).json({
      status: 'success',
      data: order
    });
  } catch (error) {
    next(error);
  }
};

exports.getUserOrders = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    const orders = await Order.find({ user: req.user._id })
      .sort('-createdAt')
      .skip(skip)
      .limit(Number(limit))
      .populate('items.book', 'title coverImage');

    const total = await Order.countDocuments({ user: req.user._id });

    res.json({
      status: 'success',
      data: {
        orders,
        pagination: {
          currentPage: Number(page),
          totalPages: Math.ceil(total / limit),
          totalOrders: total
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

exports.getOrderById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const order = await Order.findById(id)
      .populate('items.book', 'title author coverImage price')
      .populate('user', 'username email');

    if (!order) {
      throw new ApiError('Order not found', 404);
    }

    // Check authorization
    if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      throw new ApiError('Not authorized to view this order', 403);
    }

    res.json({
      status: 'success',
      data: order
    });
  } catch (error) {
    next(error);
  }
};

exports.cancelOrder = async (req, res, next) => {
  try {
    const { id } = req.params;

    const order = await Order.findById(id);

    if (!order) {
      throw new ApiError('Order not found', 404);
    }

    if (order.user.toString() !== req.user._id.toString()) {
      throw new ApiError('Not authorized to cancel this order', 403);
    }

    if (order.status !== 'pending' && order.status !== 'processing') {
      throw new ApiError('Cannot cancel order at this stage', 400);
    }

    // Restore stock
    for (const item of order.items) {
      await Book.findByIdAndUpdate(item.book, {
        $inc: { stock: item.quantity }
      });
    }

    order.status = 'cancelled';
    await order.save();

    res.json({
      status: 'success',
      data: order
    });
  } catch (error) {
    next(error);
  }
};

exports.getAllOrders = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, status } = req.query;
    const query = status ? { status } : {};
    const skip = (page - 1) * limit;

    const orders = await Order.find(query)
      .sort('-createdAt')
      .skip(skip)
      .limit(Number(limit))
      .populate('user', 'username email')
      .populate('items.book', 'title');

    const total = await Order.countDocuments(query);

    res.json({
      status: 'success',
      data: {
        orders,
        pagination: {
          currentPage: Number(page),
          totalPages: Math.ceil(total / limit),
          totalOrders: total
        }
      }
    });
  } catch (error) {
    next(error);
  }
};