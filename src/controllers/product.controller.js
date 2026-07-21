const Product = require('../models/Product.model');
const ApiError = require('../utils/ApiError');
const catchAsync = require('../utils/catchAsync');
const ApiFeatures = require('../utils/apiFeatures');

exports.createProduct = catchAsync(async (req, res, next) => {
  const product = await Product.create(req.body);
  res.status(201).json({ success: true, data: product });
});

exports.getAllProducts = catchAsync(async (req, res, next) => {
  const countFeatures = new ApiFeatures(Product.find(), req.query)
    .filter()
    .search(['name', 'sku', 'category']);
  const total = await countFeatures.query.clone().countDocuments();

  const features = new ApiFeatures(Product.find(), req.query)
    .filter()
    .search(['name', 'sku', 'category'])
    .sort()
    .paginate();

  const products = await features.query.populate('supplier', 'name');

  res.status(200).json({
    success: true,
    count: products.length,
    total,
    data: products,
  });
});

exports.getProduct = catchAsync(async (req, res, next) => {
  const product = await Product.findById(req.params.id).populate('supplier', 'name');
  if (!product) return next(new ApiError(404, 'Product not found'));
  res.status(200).json({ success: true, data: product });
});

exports.updateProduct = catchAsync(async (req, res, next) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!product) return next(new ApiError(404, 'Product not found'));
  res.status(200).json({ success: true, data: product });
});

exports.deleteProduct = catchAsync(async (req, res, next) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return next(new ApiError(404, 'Product not found'));
  res.status(200).json({ success: true, message: 'Product deleted' });
});

exports.getLowStockProducts = catchAsync(async (req, res, next) => {
  const products = await Product.find({
    $expr: { $lte: ['$stock', '$reorderLevel'] },
  });
  res.status(200).json({ success: true, count: products.length, data: products });
});