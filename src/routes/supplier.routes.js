const express = require('express');
const {
  createSupplier,
  getAllSuppliers,
  getSupplier,
  updateSupplier,
  deleteSupplier,
} = require('../controllers/supplier.controller');
const { protect } = require('../middlewares/auth.middleware');
const { restrictTo } = require('../middlewares/role.middleware');

const router = express.Router();

router.use(protect, restrictTo('owner')); // suppliers = owner only

router.route('/').get(getAllSuppliers).post(createSupplier);
router.route('/:id').get(getSupplier).patch(updateSupplier).delete(deleteSupplier);

module.exports = router;