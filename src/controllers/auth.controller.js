const User = require('../models/User.model');
const ApiError = require('../utils/ApiError');
const catchAsync = require('../utils/catchAsync');
const generateToken = require('../utils/generateToken');

exports.register = catchAsync(async (req, res, next) => {
  const { name, email, password, role } = req.body;

  const existing = await User.findOne({ email });
  if (existing) return next(new ApiError(400, 'Email already in use'));

  const user = await User.create({ name, email, password, role });

  const token = generateToken(user._id, user.role);

  res.status(201).json({
    success: true,
    token,
    data: { id: user._id, name: user.name, email: user.email, role: user.role },
  });
});

exports.login = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) return next(new ApiError(400, 'Email and password required'));

  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.comparePassword(password))) {
    return next(new ApiError(401, 'Invalid credentials'));
  }

  const token = generateToken(user._id, user.role);

  res.status(200).json({
    success: true,
    token,
    data: { id: user._id, name: user.name, email: user.email, role: user.role },
  });
});