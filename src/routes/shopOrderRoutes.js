const express = require("express");
const shopOrderService = require("../services/shopOrderService");
const { successResponse, errorResponse } = require("../utils/responseHandler");
const authMiddleware = require("../middlewares/authMiddleware");

const router = express.Router();

router.post(
  "/cart/guest-checkout", //validateInputs(guestCheckoutSchema),
  async (req, res) => {
    const { name, surname, email, phoneNumber, city, postalCode, street, houseNumber, note, cartItems } = req.body;

    try {
      const order = await shopOrderService.createGuestOrder(name, surname, email, phoneNumber, city, postalCode, street, houseNumber, note, cartItems);

      successResponse(res, 201, "Order placed successfully", order);
    } catch (e) {
      errorResponse(res, e);
    }
  }
);

router.post(
  "/cart/user-checkout",
  authMiddleware, // validateInputs(userCheckoutSchema),
  async (req, res) => {
    const { addressId } = req.body;
    const userId = req.user.id;

    try {
      const order = await shopOrderService.createUserOrder(userId, addressId);
      successResponse(res, 201, "Order placed successfully", order);
    } catch (e) {
      errorResponse(res, e);
    }
  }
);

module.exports = router;
