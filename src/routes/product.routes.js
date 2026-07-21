const express = require('express');
const {
  createProduct,
  getAllProducts,
  getProduct,
  updateProduct,
  deleteProduct,
  getLowStockProducts,
} = require('../controllers/product.controller');
const { protect } = require('../middlewares/auth.middleware');
const { restrictTo } = require('../middlewares/role.middleware');
const { productValidator } = require('../validators/product.validator');
const validate = require('../middlewares/validate.middleware');

const router = express.Router();

router.use(protect);

router.get('/low-stock', restrictTo('owner'), getLowStockProducts);

router
  .route('/')
  .get(getAllProducts)
  .post(restrictTo('owner'), productValidator, validate, createProduct);

router
  .route('/:id')
  .get(getProduct)
  .patch(restrictTo('owner'), productValidator, validate, updateProduct)
  .delete(restrictTo('owner'), deleteProduct);

module.exports = router;