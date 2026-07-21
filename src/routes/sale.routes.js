const express = require('express');
const { createSale, getAllSales, getSale, getSalesReport } = require('../controllers/sale.controller');
const { protect } = require('../middlewares/auth.middleware');
const { restrictTo } = require('../middlewares/role.middleware');
const { saleValidator } = require('../validators/sale.validator');
const validate = require('../middlewares/validate.middleware');

const router = express.Router();

router.use(protect);

router.get('/report', restrictTo('owner'), getSalesReport);

router.route('/').get(getAllSales).post(saleValidator, validate, createSale);
router.route('/:id').get(getSale);

module.exports = router;