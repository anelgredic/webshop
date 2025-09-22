const express = require("express");
const adminMiddleware = require("../middlewares/adminMiddleware");
const productService = require("../services/productService");
const validateInputs = require("../middlewares/validateInputs");
const { successResponse, errorResponse } = require("../utils/responseHandler");
const { createProduct, updateProduct, productId } = require("../utils/validations/productValidations");

const router = express.Router();

router.post("/products", adminMiddleware, validateInputs(createProduct), async (req, res) => {
  try {
    const { subcategoryId, productName, description, currentPrice, oldPrice, quantityInStock, coverImageUrl } = req.body;
    const product = await productService.createProduct(subcategoryId, productName, description, currentPrice, oldPrice, quantityInStock, coverImageUrl);
    successResponse(res, 201, "Product created successfully", product);
  } catch (e) {
    errorResponse(res, e);
  }
});

router.get("/products", async (req, res) => {
  try {
    const products = await productService.fetchProducts();
    successResponse(res, 200, "Products fetched successfully", products);
  } catch (e) {
    errorResponse(res, e);
  }
});

router.get("/products/:productId", validateInputs(productId), async (req, res) => {
  try {
    const { productId } = req.params;
    const product = await productService.getProductById(productId);
    successResponse(res, 200, "Product retrived successfully", product);
  } catch (e) {
    errorResponse(res, e);
  }
});

router.put("/products/:productId", adminMiddleware, validateInputs(updateProduct), async (req, res) => {
  const { productId } = req.params;
  const { subcategoryId, productName, description, currentPrice, oldPrice, quantityInStock, coverImageUrl } = req.body;

  try {
    const product = await productService.updateProduct(productId, subcategoryId, productName, description, currentPrice, oldPrice, quantityInStock, coverImageUrl);
    successResponse(res, 200, "Product updated successfully", product);
  } catch (e) {
    errorResponse(res, e);
  }
});

router.delete("/products/:productId", adminMiddleware, validateInputs(productId), async (req, res) => {
  try {
    const { productId } = req.params;
    await productService.deleteProduct(productId);
    successResponse(res, 200, "Product deleted successfully");
  } catch (e) {
    errorResponse(res, e);
  }
});

module.exports = router;
