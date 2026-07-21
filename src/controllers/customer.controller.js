const Customer = require('../models/Customer.model');
const ApiError = require('../utils/ApiError');
const catchAsync = require('../utils/catchAsync');
const ApiFeatures = require('../utils/apiFeatures');

exports.createCustomer = catchAsync(async (req, res, next) => {
  const customer = await Customer.create(req.body);
  res.status(201).json({ success: true, data: customer });
});

exports.getAllCustomers = catchAsync(async (req, res, next) => {
  const features = new ApiFeatures(Customer.find(), req.query)
    .filter()
    .search(['name', 'email', 'phone'])
    .sort()
    .paginate();

  const customers = await features.query;
  res.status(200).json({ success: true, count: customers.length, data: customers });
});

exports.getCustomer = catchAsync(async (req, res, next) => {
  const customer = await Customer.findById(req.params.id);
  if (!customer) return next(new ApiError(404, 'Customer not found'));
  res.status(200).json({ success: true, data: customer });
});

exports.updateCustomer = catchAsync(async (req, res, next) => {
  const customer = await Customer.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!customer) return next(new ApiError(404, 'Customer not found'));
  res.status(200).json({ success: true, data: customer });
});

exports.deleteCustomer = catchAsync(async (req, res, next) => {
  const customer = await Customer.findByIdAndDelete(req.params.id);
  if (!customer) return next(new ApiError(404, 'Customer not found'));
  res.status(200).json({ success: true, message: 'Customer deleted' });
});