const express = require('express');
const router = express.Router();
const orderController = require('../controllers/order.controller');

// POST - Create Order
router.post('/', orderController.createOrder);

// GET - Retrieve All Orders
router.get('/', orderController.getOrders);

// GET - Retrieve Order by ID
router.get('/:id', orderController.getOrderById);

// PUT - Update Order
router.put('/:id', orderController.updateOrder);

// DELETE - Delete Order
router.delete('/:id', orderController.deleteOrder);

module.exports = router;