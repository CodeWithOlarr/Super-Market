const Supplier = require('../models/Supplier.model');
const ApiError = require('../utils/ApiError');
const catchAsync = require('../utils/catchAsync');
const ApiFeatures = require('../utils/apiFeatures');

exports.createSupplier = catchAsync(async (req, res, next) => {
  const supplier = await Supplier.create(req.body);
  res.status(201).json({ success: true, data: supplier });
});

exports.getAllSuppliers = catchAsync(async (req, res, next) => {
  const features = new ApiFeatures(Supplier.find(), req.query)
    .filter()
    .search(['name', 'email', 'phone'])
    .sort()
    .paginate();

  const suppliers = await features.query;
  res.status(200).json({ success: true, count: suppliers.length, data: suppliers });
});

exports.getSupplier = catchAsync(async (req, res, next) => {
  const supplier = await Supplier.findById(req.params.id);
  if (!supplier) return next(new ApiError(404, 'Supplier not found'));
  res.status(200).json({ success: true, data: supplier });
});

exports.updateSupplier = catchAsync(async (req, res, next) => {
  const supplier = await Supplier.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!supplier) return next(new ApiError(404, 'Supplier not found'));
  res.status(200).json({ success: true, data: supplier });
});

exports.deleteSupplier = catchAsync(async (req, res, next) => {
  const supplier = await Supplier.findByIdAndDelete(req.params.id);
  if (!supplier) return next(new ApiError(404, 'Supplier not found'));
  res.status(200).json({ success: true, message: 'Supplier deleted' });
});