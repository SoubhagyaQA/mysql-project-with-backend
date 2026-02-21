// const validationMiddleware = (schema) => {
//   return (req, res, next) => {
//     const { error } = schema.validate(req.body);
//     if (error) return res.status(400).json({ message: error.details[0].message });
//     next();
//   };
// };

// module.exports = validationMiddleware;

const Joi = require("joi");

const registerValidator = async (req, res, next) => {
  try {
const registerSchema = Joi.object({
  name: Joi.string().required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid("admin", "user").required(),
});

const { error } = registerSchema.validate(req.body);
if (error) {
    return res.status(400).json({
        status: 'error',
        message: 'Validation failed',
        details: error.details.map((err) => err.message),
      });
    }
    next();
  } catch (err) {
    return res.status(500).json({
      status: 'error',
      message: 'Internal Server Error',
    });
  }
};


const loginValidator = async (req, res, next) => {
  try {
const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});
const { error } = loginSchema.validate(req.body);
if (error) {
    return res.status(400).json({
        status: 'error',
        message: 'Validation failed',
        details: error.details.map((err) => err.message),
      });
    }
    next();
  } catch (err) {
    return res.status(500).json({
      status: 'error',
      message: 'Internal Server Error',
    });
  }
};


// ================= CREATE ORDER VALIDATOR =================

const createOrderValidator = async (req, res, next) => {
  try {

    const orderSchema = Joi.object({
      amount: Joi.number()
        .positive()
        .required()
        .messages({
          "number.base": "Amount must be a number",
          "number.positive": "Amount must be greater than 0",
          "any.required": "Amount is required"
        }),

      currency: Joi.string()
        .valid("INR")
        .required()
        .messages({
          "any.only": "Currency must be INR",
          "any.required": "Currency is required"
        })
    });

    const { error } = orderSchema.validate(req.body);

    if (error) {
      return res.status(400).json({
        status: "error",
        message: "Validation failed",
        details: error.details.map((err) => err.message),
      });
    }

    next();

  } catch (err) {
    return res.status(500).json({
      status: "error",
      message: "Internal Server Error",
    });
  }
};



// ================= VERIFY PAYMENT VALIDATOR =================

const verifyPaymentValidator = async (req, res, next) => {
  try {

    const verifySchema = Joi.object({
      razorpay_order_id: Joi.string().required().messages({
        "any.required": "Order ID is required"
      }),

      razorpay_payment_id: Joi.string().required().messages({
        "any.required": "Payment ID is required"
      }),

      razorpay_signature: Joi.string().required().messages({
        "any.required": "Signature is required"
      }),

      amount: Joi.number()
        .positive()
        .required()
        .messages({
          "number.base": "Amount must be a number",
          "number.positive": "Amount must be greater than 0",
          "any.required": "Amount is required"
        }),

      currency: Joi.string()
        .valid("INR")
        .required()
        .messages({
          "any.only": "Currency must be INR",
          "any.required": "Currency is required"
        })
    });

    const { error } = verifySchema.validate(req.body);

    if (error) {
      return res.status(400).json({
        status: "error",
        message: "Validation failed",
        details: error.details.map((err) => err.message),
      });
    }

    next();

  } catch (err) {
    return res.status(500).json({
      status: "error",
      message: "Internal Server Error",
    });
  }
};



module.exports = {
   registerValidator, 
   loginValidator, 
   createOrderValidator, 
   verifyPaymentValidator
  };

