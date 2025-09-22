const db = require("../database/models/index");
const cartService = require("./cartService");
const productService = require("./productService");
const addressService = require("./addressService");
const CustomError = require("../utils/customError");

class ShopOrder {
  constructor(db) {
    this.db = db;
  }

  async createGuestOrder(name, surname, email, phoneNumber, city, postalCode, street, houseNumber, note, cartItems) {
    if (!cartItems || cartItems.length === 0) {
      throw new CustomError("Cart is empty", 400);
    }

    const transaction = await this.db.sequelize.transaction();

    try {
      for (const item of cartItems) {
        const product = await this.db.Product.findByPk(item.productId, { transaction });
        if (!product) {
          throw new CustomError("Product not found!", 404);
        }
        item.product = product; // Dodaj proizvod u item
      }

      const orderTotal = this.calculateTotal(cartItems);
      const FREE_SHIPPING_THRESHOLD = Number(process.env.FREE_SHIPPING_THRESHOLD) || 40;
      const SHIPPING_COST = Number(process.env.SHIPPING_COST) || 5;
      const shippingCost = orderTotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;

      const shopOrder = await this.db.ShopOrder.create(
        {
          userId: null,
          name,
          surname,
          email,
          phoneNumber,
          city,
          postalCode,
          street,
          houseNumber,
          note,
          shippingCost,
          orderTotal,
          status: "pending",
        },
        { transaction }
      );

      for (const item of cartItems) {
        const product = item.product;

        const MAX_QUANTITY_PER_ORDER = Number(process.env.MAX_QUANTITY_PER_ORDER) || 10;
        if (item.quantity > MAX_QUANTITY_PER_ORDER) {
          throw new CustomError(`You cannot order more than ${MAX_QUANTITY_PER_ORDER} units of ${product.productName}.`, 400);
        }

        if (product.quantityInStock < item.quantity) {
          throw new CustomError(`There is/are currently ${product.quantityInStock} of ${product.productName} in stock.`, 400);
        }

        await this.db.OrderItem.create(
          {
            shopOrderId: shopOrder.id,
            productId: item.productId,
            quantity: item.quantity,
            price: product.currentPrice,
          },
          { transaction }
        );

        product.quantityInStock -= item.quantity;
        await product.save({ transaction });
      }

      await transaction.commit();
      return shopOrder;
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  async createUserOrder(userId, addressId) {
    const cart = await cartService.getUserCart(userId);
    if (!cart || cart.cartItems.length === 0) {
      throw new CustomError("Cart is empty", 400);
    }

    const address = await addressService.findAddressById(userId, addressId);
    const transaction = await this.db.sequelize.transaction();

    try {
      const orderTotal = this.calculateTotal(cart.cartItems);
      const FREE_SHIPPING_THRESHOLD = Number(process.env.FREE_SHIPPING_THRESHOLD) || 40;
      const SHIPPING_COST = Number(process.env.SHIPPING_COST) || 5;
      const shippingCost = orderTotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;

      const shopOrder = await this.db.ShopOrder.create(
        {
          userId,
          name: address.name,
          surname: address.surname,
          email: address.email,
          phoneNumber: address.phoneNumber,
          city: address.city,
          postalCode: address.postalCode,
          street: address.street,
          houseNumber: address.houseNumber,
          shippingCost,
          note: address.note,
          orderTotal,
          status: "pending",
        },
        { transaction }
      );

      for (const item of cart.cartItems) {
        const product = await this.db.Product.findByPk(item.productId, { transaction });
        if (!product) {
          throw new CustomError("Product not found!", 404);
        }

        const MAX_QUANTITY_PER_ORDER = Number(process.env.MAX_QUANTITY_PER_ORDER) || 10;
        if (item.quantity > MAX_QUANTITY_PER_ORDER) {
          throw new CustomError(`You cannot order more than ${MAX_QUANTITY_PER_ORDER} units of ${product.productName}.`, 400);
        }

        if (product.quantityInStock < item.quantity) {
          throw new CustomError(`There is/are currently ${product.quantityInStock} of ${product.productName} in stock.`, 400);
        }

        await this.db.OrderItem.create(
          {
            shopOrderId: shopOrder.id,
            productId: item.productId,
            quantity: item.quantity,
            price: product.currentPrice,
          },
          { transaction }
        );

        product.quantityInStock -= item.quantity;
        await product.save({ transaction });
      }

      await cartService.clearUserCart(userId);
      await transaction.commit();
      return shopOrder;
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  calculateTotal(cartItems) {
    return cartItems.reduce((total, item) => {
      console.log("item.product: " + item.product);

      if (!item.product || !item.product.currentPrice) {
        throw new CustomError("Invalid product data in cart", 500);
      }
      return total + item.quantity * item.product.currentPrice;
    }, 0);
  }
}

module.exports = new ShopOrder(db);
