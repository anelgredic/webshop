const db = require("../database/models/index");
const CustomError = require("../utils/customError");

class Category {
  constructor(db) {
    this.db = db;
  }

  async createCategory(name) {
    const category = await this.db.Category.create({
      name,
    });
    return category;
  }

  async fetchCategories() {
    const categories = await this.db.Category.findAll({
      include: [
        {
          model: this.db.Subcategory,
          as: "subcategories",
        },
      ],
    });
    return categories;
  }

  async getCategoryById(id) {
    const category = await this.findCategoryById(id);
    return category;
  }

  async updateCategory(id, name) {
    const category = await this.findCategoryById(id);

    const updatedCategory = await category.update({
      name,
    });
    return updatedCategory;
  }

  async deleteCategory(id) {
    const category = await this.findCategoryById(id);
    await category.destroy();
  }

  async findCategoryById(id) {
    const category = await this.db.Category.findByPk(id);
    if (!category) {
      throw new CustomError("Category not found!", 404);
    }
    return category;
  }
}

module.exports = new Category(db);
