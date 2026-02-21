const razorpay = require("../Config/razorpay");
const db = require("../Config/db");
const crypto = require("crypto");

// Create Order
exports.createOrder = async (req, res) => {
  try {
    const { amount, currency } = req.body;

    const options = {
      amount: amount * 100, 
      currency: currency || "INR",
      receipt: "receipt_" + Date.now(),
    };

    const order = await razorpay.orders.create(options);

    res.status(200).json({
      success: true,
      order,
      message: "Payment created successfully"
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Verify Payment
exports.verifyPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      amount,
      currency
    } = req.body;

    const generated_signature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(razorpay_order_id + "|" + razorpay_payment_id)
      .digest("hex");

    if (generated_signature !== razorpay_signature) {
      return res.status(400).json({ success: false, message: "Invalid signature" });
    }

    // Save in DB
    await db.query(
      `INSERT INTO payments 
      (order_id, payment_id, signature, amount, currency, status) 
      VALUES (?, ?, ?, ?, ?, ?)`,
      [
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature,
        amount,
        currency,
        "SUCCESS"
      ]
    );

    res.status(200).json({
      success: true,
      message: "Payment verified successfully"
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
