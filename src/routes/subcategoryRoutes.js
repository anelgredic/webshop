const express = require("express");
const adminMiddleware = require("../middlewares/adminMiddleware");
const subcategoryService = require("../services/subcategoryService");
const validateInputs = require("../middlewares/validateInputs");
const { createSubcategory, subcategoryId, updateSubcategory } = require("../utils/validations/subcategoryValidations");
const { successResponse, errorResponse } = require("../utils/responseHandler");

const router = express.Router();

router.post("/subcategories", adminMiddleware, validateInputs(createSubcategory), async (req, res) => {
  try {
    const { categoryId, name } = req.body;
    const subcategory = await subcategoryService.createSubcategory(categoryId, name);
    successResponse(res, 201, "Subcategory created successfully", subcategory);
  } catch (e) {
    errorResponse(res, e);
  }
});

router.get("/subcategories", async (req, res) => {
  try {
    const subcategories = await subcategoryService.fetchSubcategories();
    successResponse(res, 200, "Subcategories fetched successfully", subcategories);
  } catch (e) {
    errorResponse(res, e);
  }
});

router.get("/subcategories/:subcategoryId", validateInputs(subcategoryId), async (req, res) => {
  try {
    const { subcategoryId } = req.params;
    const subcategory = await subcategoryService.getSubcategoryById(subcategoryId);
    successResponse(res, 200, "Subcategory retrieved successfully", subcategory);
  } catch (e) {
    errorResponse(res, e);
  }
});

router.put("/subcategories/:subcategoryId", adminMiddleware, validateInputs(updateSubcategory), async (req, res) => {
  try {
    const { subcategoryId } = req.params;
    const { categoryId, name } = req.body;
    const subcategory = await subcategoryService.updateSubcategory(subcategoryId, categoryId, name);
    successResponse(res, 200, "Subcategory updated successfully", subcategory);
  } catch (e) {
    errorResponse(res, e);
  }
});

router.delete("/subcategories/:subcategoryId", adminMiddleware, validateInputs(subcategoryId), async (req, res) => {
  try {
    const { subcategoryId } = req.params;
    await subcategoryService.deleteSubcategory(subcategoryId);
    successResponse(res, 200, "Subcategory deleted successfully");
  } catch (e) {
    errorResponse(res, e);
  }
});

module.exports = router;
