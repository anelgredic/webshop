const { check } = require("express-validator");

const createProduct = [
  check("subcategoryId").notEmpty().withMessage("The subcategory ID is required.").bail().isInt().withMessage("The subcategory ID must be a positive number."),
  check("productName").trim().notEmpty().withMessage("The product name is required.").bail().isLength({ min: 3 }).withMessage("The product name must contain at least 3 characters."),
  check("description").optional().isLength({ max: 1000 }).withMessage("The description must not exceed 500 characters."),
  check("currentPrice").notEmpty().withMessage("Current price is required").bail().isFloat({ min: 0 }).withMessage("Current price must be a positive number"),
  check("oldPrice").optional().isFloat({ min: 0 }).withMessage("Old price must be a positive number"),
  check("quantityInStock").notEmpty().withMessage("Product quantity in stock is required.").bail().isInt().withMessage("Product quantity in stock must be a positive number."),
  check("coverImageUrl").optional().isURL().withMessage("Cover image URL must be a valid URL"),
];

const productId = [check("productId").notEmpty().withMessage("The product ID is required.").bail().isInt().withMessage("The product ID must be a positive number.")];

const updateProduct = [
  check("subcategoryId").notEmpty().withMessage("The subcategory ID is required.").bail().isInt().withMessage("The subcategory ID must be a positive number."),
  check("productId").notEmpty().withMessage("The product ID is required.").bail().isInt().withMessage("The product ID must be a positive number."),
  check("productName")
    .trim()
    .notEmpty()
    .withMessage("The product name is required.")
    .bail()
    .isLength({ min: 3, max: 40 })
    .withMessage("The product name must contain at least 3 characters and at most 40 characters"),
  check("description").optional().isLength({ max: 1000 }).withMessage("The description must not exceed 1000 characters."),
  check("currentPrice").notEmpty().withMessage("Current price is required").bail().isFloat({ min: 0 }).withMessage("Current price must be a positive number"),
  check("oldPrice").optional().isFloat({ min: 0 }).withMessage("Old price must be a positive number"),
  check("quantityInStock").notEmpty().withMessage("Product quantity in stock is required.").bail().isInt().withMessage("Product quantity in stock must be a positive number."),
  check("coverImageUrl").optional().isURL().withMessage("Cover image URL must be a valid URL"),
];
module.exports = { createProduct, productId, updateProduct };
