const db = require("../database/models/index");
const CustomError = require("../utils/customError");
const subcategoryService = require("./subcategoryService");

class Product {
  constructor(db) {
    this.db = db;
  }

  async createProduct(subcategoryId, productName, description, currentPrice, oldPrice, quantityInStock, coverImageUrl) {
    const subcategory = await subcategoryService.findSubcategoryById(subcategoryId);
    const product = await this.db.Product.create({
      subcategoryId,
      productName,
      description,
      currentPrice,
      oldPrice,
      quantityInStock,
      coverImageUrl,
    });
    return product;
  }

  async fetchProducts() {
    const products = await this.db.Product.findAll({});
    return products;
  }

  async getProductById(productId) {
    const product = await this.findProductById(productId);
    return product;
  }

  async updateProduct(productId, subcategoryId, productName, description, currentPrice, oldPrice, quantityInStock, coverImageUrl) {
    const product = await this.findProductById(productId);
    const subcategory = await subcategoryService.findSubcategoryById(subcategoryId);
    const updatedProduct = await product.update({
      subcategoryId,
      productName,
      description,
      currentPrice,
      oldPrice,
      quantityInStock,
      coverImageUrl,
    });
    return updatedProduct;
  }

  async deleteProduct(productId) {
    const product = await this.findProductById(productId);
    await product.destroy();
  }

  async findProductById(productId) {
    const product = await this.db.Product.findByPk(productId);
    if (!product) {
      throw new CustomError("Product not found", 404);
    }
    return product;
  }
}

module.exports = new Product(db);
