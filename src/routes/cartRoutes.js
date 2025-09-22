const express = require("express");
const cartService = require("../services/cartService");
const validateInputs = require("../middlewares/validateInputs");
const authMiddleware = require("../middlewares/authMiddleware");
// const { addToCart, removeFromCart } = require("../utils/validations/cartValidations");
const { successResponse, errorResponse } = require("../utils/responseHandler");

const router = express.Router();
// { addToCart, getCartItems, removeFromCart }

router.post("/cart/add", authMiddleware, async (req, res) => {
  // validateInputs(addToCart),
  const { productId, quantity } = req.body;
  const userId = req.user.id;

  try {
    const cart = await cartService.addToCart(userId, productId, quantity);
    console.log(cart);
    successResponse(res, 200, "Product added to cart", cart);
  } catch (e) {
    errorResponse(res, e);
  }
});

router.get("/cart", authMiddleware, async (req, res) => {
  const userId = req.user.id;

  try {
    const cart = await cartService.getCart(userId);
    successResponse(res, 200, "Cart fetched successfully", cart);
  } catch (e) {
    errorResponse(res, e);
  }
});

router.put(
  "/cart/update",
  authMiddleware, // validateInputs(updateCartItem),
  async (req, res) => {
    const { productId, quantity } = req.body;
    const userId = req.user.id;

    try {
      const cart = await cartService.updateCartItem(userId, productId, quantity);
      successResponse(res, 200, "Cart updated successfully", cart);
    } catch (e) {
      errorResponse(res, e);
    }
  }
);

router.delete("/cart/remove/:productId", authMiddleware, async (req, res) => {
  const { productId } = req.params;
  const userId = req.user.id;

  try {
    const cart = await cartService.removeCartItem(userId, productId);
    successResponse(res, 200, "Item removed from cart", cart);
  } catch (e) {
    errorResponse(res, e);
  }

  // ova mozda i ne treba

  router.delete("/cart/clear", authMiddleware, async (req, res) => {
    const userId = req.user.id;

    try {
      await cartService.clearCart(userId);
      successResponse(res, 200, "Cart cleared successfully");
    } catch (e) {
      errorResponse(res, e);
    }
  });
});

module.exports = router;
