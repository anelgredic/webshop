const db = require("../database/models/index");
const CustomError = require("../utils/customError");
const categoryService = require("./categoryService");

class Subcategory {
  constructor(db) {
    this.db = db;
  }

  async createSubcategory(categoryId, name) {
    const category = await categoryService.findCategoryById(categoryId);
    const subcategory = await this.db.Subcategory.create({
      categoryId,
      name,
    });
    return subcategory;
  }

  async fetchSubcategories() {
    const subcategories = await this.db.Subcategory.findAll();
    return subcategories;
  }

  async getSubcategoryById(id) {
    const subcategory = await this.findSubcategoryById(id);
    return subcategory;
  }

  async updateSubcategory(subcategoryId, categoryId, name) {
    const subcategory = await this.findSubcategoryById(subcategoryId);
    const category = await categoryService.findCategoryById(categoryId);
    const updatedSubcategory = await subcategory.update({
      categoryId,
      name,
    });
    return updatedSubcategory;
  }

  async deleteSubcategory(id) {
    const subcategory = await this.findSubcategoryById(id);
    await subcategory.destroy();
  }

  async findSubcategoryById(id) {
    const subcategory = await this.db.Subcategory.findByPk(id);
    if (!subcategory) {
      throw new CustomError("Subcategory not found!", 404);
    }
    return subcategory;
  }
}

module.exports = new Subcategory(db);
