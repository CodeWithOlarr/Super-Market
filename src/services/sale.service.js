const mongoose = require('mongoose');
const Product = require('../models/Product.model');
const Sale = require('../models/Sale.model');
const ApiError = require('../utils/ApiError');

exports.createSale = async ({ items, customer, cashierId, paymentMethod }) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    let totalAmount = 0;
    const saleItems = [];

    for (const item of items) {
      const product = await Product.findById(item.product).session(session);

      if (!product) {
        throw new ApiError(404, `Product not found: ${item.product}`);
      }

      if (product.stock < item.quantity) {
        throw new ApiError(400, `Insufficient stock for ${product.name}. Available: ${product.stock}`);
      }

      product.stock -= item.quantity;
      await product.save({ session });

      const lineTotal = product.price * item.quantity;
      totalAmount += lineTotal;

      saleItems.push({
        product: product._id,
        name: product.name,
        quantity: item.quantity,
        priceAtSale: product.price,
      });
    }

    const sale = await Sale.create(
      [
        {
          items: saleItems,
          customer: customer || undefined,
          cashier: cashierId,
          totalAmount,
          paymentMethod,
        },
      ],
      { session }
    );

    await session.commitTransaction();
    session.endSession();

    return sale[0];
  } catch (err) {
    await session.abortTransaction();
    session.endSession();
    throw err;
  }
};