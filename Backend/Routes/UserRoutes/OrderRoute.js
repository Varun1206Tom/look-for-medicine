const express = require("express");
const UserRegistrationSchema = require("../../Schema/UserSchema/UserRegistrationSchema");
const BookingSchema = require("../../Schema/UserSchema/BookingSchema");
const Razorpay = require("razorpay");
const crypto = require("crypto");
const {
  sendInternalSeverErrorMsg,
} = require("../../CustomFunction/constant/Constant");
const {
  AuthenticateUser,
  restrictToOwnProfile,
} = require("../../CustomFunction/middleware/Authenticate");

const router = express.Router();

router.get(
  "/getOrders",
  AuthenticateUser(UserRegistrationSchema),
  restrictToOwnProfile(BookingSchema),
  async (req, res) => {
    try {
      const bookingData = req.bookingData;
      return res.status(200).json(bookingData);
    } catch (error) {
      sendInternalSeverErrorMsg(res);
    }
  }
);

router.post("/order", async (req, res) => {
  try {
    const instance = new Razorpay({
      key_id: process.env.KEY_ID,
      key_secret: process.env.KEY_SECRET,
    });
    const options = {
      amount: req.body.totalAmount * 100,
      currency: "INR",
      receipt: crypto.randomBytes(10).toString("hex"),
    };

    instance.orders.create(options, (error, order) => {
      if (error) {
        return res
          .status(500)
          .json({ message: "Failed to create Razorpay order." });
      }
      res.status(200).json({ data: order });
    });
  } catch (error) {
    console.log("Internal server error:", error);
    res.status(500).json({ message: "Internal Server Error!" });
  }
});

router.post(
  "/verify",
  AuthenticateUser(UserRegistrationSchema),
  async (req, res) => {
    const {
      selectedStore,
      totalAmount,
      userName,
      phone,
      shipmentAddress,
      quantity,
    } = req.body;

    const userId = req.user._id;
    try {
      const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
        req.body;
      const sign = razorpay_order_id + "|" + razorpay_payment_id;
      const expectedSign = crypto
        .createHmac("sha256", process.env.KEY_SECRET) // Use the key_secret directly here
        .update(sign.toString())
        .digest("hex");

      if (razorpay_signature === expectedSign) {
        const newBooking = new BookingSchema({
          razorpay_payment_id: req.body.razorpay_payment_id,
          razorpay_order_id: req.body.razorpay_order_id,
          userName,
          phone,
          shipmentAddress,
          totalAmount,
          quantity,
          orderData: {
            medicineName: req.body.medicineName,
            price: req.body.price,
          },
          userId: userId,
          storeId: selectedStore._id,
        });

        await newBooking.save();
        return res
          .status(200)
          .json({ message: "Payment verified successfully" });
      } else {
        return res.status(400).json({ error: "Invalid signature sent!" });
      }
    } catch (error) {
      console.log("Internal server error:", error);
      res.status(500).json({ message: "Internal Server Error!" });
    }
  }
);

module.exports = router;
