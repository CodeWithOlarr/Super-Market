const Sale = require('../models/Sale.model');
const ApiError = require('../utils/ApiError');
const catchAsync = require('../utils/catchAsync');
const ApiFeatures = require('../utils/apiFeatures');
const saleService = require('../services/sale.service');
const reportService = require('../services/report.service');

exports.createSale = catchAsync(async (req, res, next) => {
  const { items, customer, paymentMethod } = req.body;

  if (!items || !items.length) {
    return next(new ApiError(400, 'Sale must include at least one item'));
  }

  const sale = await saleService.createSale({
    items,
    customer,
    cashierId: req.user._id,
    paymentMethod,
  });

  res.status(201).json({ success: true, data: sale });
});

exports.getAllSales = catchAsync(async (req, res, next) => {
  const countFeatures = new ApiFeatures(Sale.find(), req.query).filter();
  const total = await countFeatures.query.clone().countDocuments();

  const features = new ApiFeatures(Sale.find(), req.query).filter().sort().paginate();

  const sales = await features.query
    .populate('cashier', 'name email')
    .populate('customer', 'name phone');

  res.status(200).json({ success: true, count: sales.length, total, data: sales });
});

exports.getSale = catchAsync(async (req, res, next) => {
  const sale = await Sale.findById(req.params.id)
    .populate('cashier', 'name email')
    .populate('customer', 'name phone');
  if (!sale) return next(new ApiError(404, 'Sale not found'));
  res.status(200).json({ success: true, data: sale });
});

exports.getSalesReport = catchAsync(async (req, res, next) => {
  const { startDate, endDate } = req.query;
  const report = await reportService.getSalesReport({ startDate, endDate });
  res.status(200).json({ success: true, data: report });
});