const express = require("express");
const categoryService = require("../services/categoryService");
const adminMiddleware = require("../middlewares/adminMiddleware");
const validateInputs = require("../middlewares/validateInputs");
const { createCategory, categoryId, updateCategory } = require("../utils/validations/categoryValidations");
const { successResponse, errorResponse } = require("../utils/responseHandler");

const router = express.Router();

router.post("/categories", adminMiddleware, validateInputs(createCategory), async (req, res) => {
  try {
    const { name } = req.body;

    const category = await categoryService.createCategory(name);
    successResponse(res, 201, "Category created successfully!", category);
  } catch (e) {
    errorResponse(res, e);
  }
});

// Vraca kategorije sa podkategorijama
router.get("/categories", async (req, res) => {
  try {
    const categories = await categoryService.fetchCategories();

    successResponse(res, 200, "Categories fetched successfully", categories);
  } catch (e) {
    errorResponse(res, e);
  }
});

router.get("/categories/:categoryId", validateInputs(categoryId), async (req, res) => {
  try {
    const { categoryId } = req.params;
    const category = await categoryService.getCategoryById(categoryId);
    successResponse(res, 200, "Category retrieved successfully", category);
  } catch (e) {
    errorResponse(res, e);
  }
});

router.put("/categories/:categoryId", adminMiddleware, validateInputs(updateCategory), async (req, res) => {
  try {
    console.log("Updating category...");
    const { categoryId } = req.params;
    const { name } = req.body;
    const category = await categoryService.updateCategory(categoryId, name);
    successResponse(res, 200, "Category updated successfully", category);
  } catch (e) {
    errorResponse(res, e);
  }
});

router.delete("/categories/:categoryId", adminMiddleware, validateInputs(categoryId), async (req, res) => {
  try {
    const { categoryId } = req.params;
    await categoryService.deleteCategory(categoryId);
    successResponse(res, 200, "Category deleted successfully");
  } catch (e) {
    errorResponse(res, e);
  }
});

module.exports = router;
