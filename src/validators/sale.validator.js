const { body } = require('express-validator');

exports.saleValidator = [
  body('items').isArray({ min: 1 }).withMessage('Sale must include at least one item'),
  body('items.*.product').notEmpty().withMessage('Product ID is required for each item'),
  body('items.*.quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
  body('paymentMethod').optional().isIn(['cash', 'card', 'transfer']).withMessage('Invalid payment method'),
];