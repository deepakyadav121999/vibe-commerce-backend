const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Cart = require('../models/Cart');

// @route   POST /api/checkout
// @desc    Process checkout and create order
// @access  Public
router.post('/', async (req, res) => {
  try {
    const { customerName, customerEmail, cartItems, userId = 'guest-user' } = req.body;

    // Validation
    if (!customerName || !customerEmail) {
      return res.status(400).json({
        success: false,
        message: 'Customer name and email are required'
      });
    }

    if (!cartItems || cartItems.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Cart is empty'
      });
    }

    // Calculate total
    const total = cartItems.reduce((sum, item) => {
      return sum + (item.price * item.quantity);
    }, 0);

    // Generate order number
    const orderNumber = `VC-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    // Create order
    const order = await Order.create({
      customerName,
      customerEmail,
      cartItems,
      total,
      orderNumber,
      status: 'completed'
    });

    // Clear cart after successful checkout
    const cart = await Cart.findOne({ userId });
    if (cart) {
      cart.items = [];
      cart.total = 0;
      await cart.save();
    }

    // Send mock receipt
    const receipt = {
      orderNumber: order.orderNumber,
      customerName: order.customerName,
      customerEmail: order.customerEmail,
      items: order.cartItems,
      total: order.total,
      timestamp: order.createdAt,
      status: order.status,
      message: 'Thank you for your order! This is a mock checkout - no actual payment was processed.'
    };

    res.status(201).json({
      success: true,
      message: 'Order placed successfully',
      data: receipt
    });
  } catch (error) {
    console.error('Error processing checkout:', error);
    res.status(500).json({
      success: false,
      message: 'Error processing checkout',
      error: error.message
    });
  }
});

// @route   GET /api/checkout/orders
// @desc    Get all orders (for demo purposes)
// @access  Public
router.get('/orders', async (req, res) => {
  try {
    const orders = await Order.find({}).sort({ createdAt: -1 });
    res.json({
      success: true,
      count: orders.length,
      data: orders
    });
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching orders',
      error: error.message
    });
  }
});

module.exports = router;


