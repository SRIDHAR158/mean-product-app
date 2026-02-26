const Order = require('../models/order.model');
const mysqlPool = require('../config/mysql');

// Helper function to check if user exists in MySQL
async function checkUserExists(userId) {
  const [rows] = await mysqlPool.query(
    'SELECT id FROM users WHERE id = ?',
    [userId]
  );
  return rows.length > 0;
}

// CREATE Order
exports.createOrder = async (req, res) => {
  try {
    const { userId, productIds, totalAmount } = req.body;

    // Basic validation
    if (!userId) {
      return res.status(400).json({ message: 'userId is required' });
    }

    if (!Array.isArray(productIds) || productIds.length === 0) {
      return res.status(400).json({
        message: 'productIds must be a non-empty array',
      });
    }

    if (totalAmount == null || totalAmount < 0) {
      return res.status(400).json({
        message: 'totalAmount must be a valid positive number',
      });
    }

    // Validate userId against MySQL users table
    const userExists = await checkUserExists(userId);
    if (!userExists) {
      return res.status(400).json({
        message: 'Invalid userId: user does not exist in Users table',
      });
    }

    // Create Order in MongoDB
    const order = new Order({
      userId,        // FK reference to MySQL users.id
      productIds,
      totalAmount,
    });

    const savedOrder = await order.save();

    return res.status(201).json({
      message: 'Order created successfully',
      data: savedOrder,
    });
  } catch (error) {
    console.error('Create Order Error:', error);
    return res.status(500).json({
      message: 'Internal server error',
      error: error.message,
    });
  }
};

// GET ALL ORDERS  (Needed for Angular list page)
exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });

    res.status(200).json({
      message: 'Orders fetched successfully',
      data: orders
    });

  } catch (error) {
    console.error('Get Orders Error:', error);
    res.status(500).json({
      message: 'Internal server error',
      error: error.message
    });
  }
};

// GET Order by ID
exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('userId');

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.status(200).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE Order
exports.updateOrder = async (req, res) => {
  try {
    const { userId, productIds, totalAmount } = req.body;

    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      { userId, productIds, totalAmount },
      { new: true, runValidators: true, returnDocument: 'after' }
    );

    if (!updatedOrder) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.status(200).json({
      message: 'Order updated successfully',
      data: updatedOrder,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE Order
exports.deleteOrder = async (req, res) => {
  try {
    const deletedOrder = await Order.findByIdAndDelete(req.params.id);

    if (!deletedOrder) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.status(200).json({ message: 'Order deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};