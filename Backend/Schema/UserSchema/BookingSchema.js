const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const BookingSchema = new Schema({
  userName: {
    type: String,
    required: true,
  },
  phone: {
    type: Number,
    required: true,
  },
  shipmentAddress: {
    type: String,
    required: true,
  },
  bookingDate: {
    type: Date,
    default: Date.now,
  },
  quantity: {
    type: Number,
    default: 1,
  },
  totalAmount: {
    type: Number,
    required: true,
  },
  razorpay_payment_id: {
    type: String,
  },
  razorpay_order_id: {
    type: String,
  },
  orderData: {
    type: Object,
    required: true,
  },
  delivered: {
    type: Boolean,
    default: false,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "USER_REGISTRATION_DATA",
  },
  storeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "STORE_REGISTRATION_DATA",
  },
});

module.exports = mongoose.model("BOOKING_DATA", BookingSchema);
