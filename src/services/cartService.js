const db = require("../database/models/index");
const CustomError = require("../utils/customError");
const productService = require("./productService");

class Cart {
  constructor(db) {
    this.db = db;
  }

  async addToCart(userId, productId, quantity) {
    const product = await productService.findProductById(productId);

    return this.addToUserCart(userId, productId, quantity);
  }

  async addToUserCart(userId, productId, quantity) {
    const cart = await this.db.Cart.findOrCreate({
      where: { userId },
      defaults: { userId },
    }).then(([cart]) => cart);

    let cartItem = await this.db.CartItem.findOne({ where: { cartId: cart.id, productId } });

    if (cartItem) {
      cartItem.quantity += quantity;
      await cartItem.save();
    } else {
      await this.db.CartItem.create({
        cartId: cart.id,
        productId,
        quantity,
      });
    }

    return this.getUserCart(userId);
  }

  async getUserCart(userId) {
    return this.db.Cart.findOne({
      where: { userId },
      include: [{ model: this.db.CartItem, as: "cartItems", include: [{ model: this.db.Product, as: "product" }] }],
    });
  }

  // ======= Get cart ========

  async getCart(userId) {
    return this.getUserCart(userId);
  }

  // ======= Update Cart ========

  async updateCartItem(userId, productId, quantity) {
    return this.updateUserCartItem(userId, productId, quantity);
  }

  async updateUserCartItem(userId, productId, quantity) {
    const cart = await this.getUserCart(userId);
    if (!cart) throw new Error("Cart not found");

    let cartItem = await this.db.CartItem.findOne({ where: { cartId: cart.id, productId } });

    if (!cartItem) throw new Error("Product not in cart");

    if (quantity > 0) {
      cartItem.quantity = quantity;
      await cartItem.save();
    } else {
      await cartItem.destroy();
    }

    return this.getUserCart(userId);
  }

  // ======== Delete cart item ========

  async removeCartItem(userId, productId) {
    return this.removeUserCartItem(userId, productId);
  }

  async removeUserCartItem(userId, productId) {
    const cart = await this.getUserCart(userId);
    if (!cart) throw new Error("Cart not found");

    await this.db.CartItem.destroy({ where: { cartId: cart.id, productId } });

    return this.getUserCart(userId);
  }

  // ======== Clear cart =========

  async clearCart(userId) {
    return this.clearUserCart(userId);
  }

  async clearUserCart(userId) {
    const cart = await this.getUserCart(userId);
    if (cart) {
      await this.db.CartItem.destroy({ where: { cartId: cart.id } });
    }
  }
}

module.exports = new Cart(db);
