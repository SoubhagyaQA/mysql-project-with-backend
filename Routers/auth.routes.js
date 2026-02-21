const express = require("express");
const router = express.Router();
const { register, login, refreshToken } = require("../Controller/auth.controller");
const validation = require("../Middlewares/validation");
const { registerSchema, loginSchema } = require("../Models/auth.schema");
const paymentController =require("../Controller/payment.controller")

//router.post("/register", validation(registerSchema), register);
router.post("/register", validation.registerValidator, register);
router.post("/login", validation.loginValidator, login);
router.post("/refresh-token", refreshToken);

router.post("/create-order", paymentController.createOrder);
router.post("/verify-payment", paymentController.verifyPayment);


module.exports = router;
